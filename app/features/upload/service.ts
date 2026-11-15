import { uploadFileToIris } from "./api";
import type { UploadJobChange } from "./state";
import {
  beginUpload,
  completeJob,
  failJob,
  jobInProgress,
  jobWaiting,
  progressOnJob,
  type UploadJob,
} from "./types";

const CONCURRENCY_MAX = 5;

export type NotifyUploadJobChange = (change: UploadJobChange) => void;

export type UploadJobContext = {
  abort: AbortSignal;
  onLaterChange: NotifyUploadJobChange;
};

export function tickUploadJob(
  jobs: UploadJob[],
  ctx: UploadJobContext,
): { changes: UploadJobChange[]; processing: boolean } {
  const uploads = jobs.filter(jobInProgress).length;
  const picked = pickNextJob(uploads, jobs);

  if (picked.length === 0) {
    return {
      changes: [],
      processing: uploads > 0,
    };
  }

  const changes = [];

  for (const job of jobs) {
    if (picked.includes(job.id)) {
      console.log(`${job.id} | Uploading file...`);
      changes.push({
        id: job.id,
        newJob: executeFileUpload(job, ctx),
      });
      console.log(`${job.id} | Registered`);
    }
  }

  return { changes, processing: true };
}

function pickNextJob(currentUploads: number, jobs: UploadJob[]): string[] {
  if (currentUploads >= CONCURRENCY_MAX) {
    return [];
  }

  const pickable = CONCURRENCY_MAX - currentUploads;
  return jobs
    .filter(jobWaiting)
    .slice(0, pickable)
    .map((job) => job.id);
}

function executeFileUpload(job: UploadJob, ctx: UploadJobContext): UploadJob {
  queueMicrotask(() => {
    void uploadFileToIris(job.raw ? "related-file" : "new-photo", {
      abort: ctx.abort,
      file: job.file,
      onProgress: ({ ratio }) => {
        ctx.onLaterChange({
          id: job.id,
          newJob: progressOnJob(job, ratio),
        });
      },
    })
      .then((conclusion) => {
        ctx.onLaterChange({
          id: job.id,
          newJob: completeJob(job, conclusion),
        });
      })
      .catch((e: unknown) => {
        ctx.onLaterChange({
          id: job.id,
          newJob: failJob(job, e),
        });
      });
  });
  return beginUpload(job);
}
