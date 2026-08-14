import { atom, useStore } from "jotai";
import type { Store } from "jotai/vanilla/store";
import { useEffect, useRef } from "react";

import { tickUploadJob } from "./service";
import { newJobForFile, type UploadJob } from "./types";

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
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  const registerUpload = (file: File) => {
    const jobs = store.get(uploadJobs);
    store.set(uploadJobs, [...jobs, newJobForFile(file)]);
    startInterval();
  };

  const tickUpload = (): { processing: boolean } => {
    const jobs = store.get(uploadJobs);
    const result = tickUploadJob(jobs, {
      abort,
      onLaterChange: (changes) => {
        applyChangeToStore(store, [changes]);
      },
    });

    applyChangeToStore(store, result.changes);

    return { processing: result.processing };
  };

  const startInterval = () => {
    if (ref.current !== null) {
      return;
    }

    ref.current = setTimeout(() => {
      const result = tickUpload();
      ref.current = null;
      if (result.processing) {
        startInterval();
      }
    }, 200);
  };

  useEffect(() => {
    return () => {
      const timeout = ref.current;
      if (timeout !== null) {
        clearTimeout(timeout);
      }
    };
  }, []);

  return {
    registerUpload,
    tickUpload,
  };
}
