import { atom, useStore } from "jotai";
import type { Store } from "jotai/vanilla/store";

import { tickUploadJob } from "./service";
import { jobInProgress, newJobForFile, type UploadJob } from "./types";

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

export function usePhotoUpload(abort: AbortSignal) {
  const store = useStore();

  const registerUploads = (file: File[]) => {
    const jobs = store.get(uploadJobs);

    if (jobs.filter(jobInProgress).length === 0) {
      store.set(uploadJobs, file.map(newJobForFile));
    } else {
      store.set(uploadJobs, [...jobs, ...file.map(newJobForFile)]);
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
