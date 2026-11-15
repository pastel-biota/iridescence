import { atom, useStore } from "jotai";
import type { Store } from "jotai/vanilla/store";

import { tickUploadJob } from "./service";
import {
  jobInProgress,
  newJobForFile,
  type UploadJob,
  type UploadStatus,
} from "./types";

export const uploadJobs = atom<UploadJob[]>([]);

export type UploadJobChange = {
  id: string;
  newJob: UploadJob;
};

function applyChange(
  jobs: UploadJob[],
  changes: UploadJobChange[],
): UploadJob[] {
  const newJob = jobs.map((job) => {
    const change = changes.find((change) => change.id === job.id);
    if (change !== undefined) {
      return change.newJob;
    }
    return job;
  });
  return newJob;
}

function applyChangeToStore(store: Store, changes: UploadJobChange[]) {
  const job = store.get(uploadJobs);
  const newJob = applyChange(job, changes);
  store.set(uploadJobs, newJob);
}

const sortStatusOrder: Record<UploadStatus["status"], number> = {
  queued: 0,
  uploading: 1,
  done: 2,
  error: 3,
};

function sortJob(original: UploadJob[]): UploadJob[] {
  const queued = original.filter(
    (job) => sortStatusOrder[job.status.status] == sortStatusOrder["queued"],
  );
  const alreadyOngoing = original.filter(
    (job) => sortStatusOrder[job.status.status] >= sortStatusOrder["uploading"],
  );

  const rawImage = [];
  const nonRawImage = [];

  for (const image of queued) {
    if (image.raw) {
      rawImage.push(image);
    } else {
      nonRawImage.push(image);
    }
  }

  const jobs = [...nonRawImage, ...rawImage, ...alreadyOngoing];

  return jobs;
}

export function usePhotoUpload(abort: AbortSignal) {
  const store = useStore();

  const registerUploads = (file: File[]) => {
    const jobs = store.get(uploadJobs);

    if (jobs.filter(jobInProgress).length === 0) {
      store.set(uploadJobs, sortJob(file.map(newJobForFile)));
    } else {
      store.set(uploadJobs, sortJob([...jobs, ...file.map(newJobForFile)]));
    }

    tickUpload();
  };

  const tickUpload = (): { processing: boolean } => {
    const jobs = store.get(uploadJobs);
    const result = tickUploadJob(jobs, {
      abort,
      onLaterChange: (changes) => {
        applyChangeToStore(store, [changes]);
        tickUpload();
      },
    });

    applyChangeToStore(store, result.changes);

    return { processing: result.processing };
  };

  return {
    registerUpload: registerUploads,
    tickUpload,
  };
}
