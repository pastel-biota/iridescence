export type UploadJob = {
  id: string;
  file: File;
  status: UploadStatus;
};

export type UploadStatus =
  | { status: "queued" }
  | { status: "uploading"; progress: number }
  | { status: "done"; skipped: boolean }
  | { status: "error"; error: unknown };

export type UploadConclusion = Extract<
  UploadStatus,
  { status: "done" | "error" }
>;

export function newJobForFile(file: File): UploadJob {
  return {
    id: Math.random().toString(),
    file,
    status: { status: "queued" },
  };
}

export function jobWaiting(job: UploadJob): boolean {
  return job.status.status === "queued";
}

export function jobInProgress(job: UploadJob): boolean {
  return job.status.status === "uploading";
}

export function jobHandled(job: UploadJob): boolean {
  return ["done", "error"].includes(job.status.status);
}

export function beginUpload(job: UploadJob): UploadJob {
  return {
    ...job,
    status: { status: "uploading", progress: 0 },
  };
}

export function progressOnJob(job: UploadJob, progress: number): UploadJob {
  return {
    ...job,
    status: { status: "uploading", progress },
  };
}

export function completeJob(
  job: UploadJob,
  conclusion: UploadConclusion,
): UploadJob {
  return {
    ...job,
    status: conclusion,
  };
}

export function failJob(job: UploadJob, error: unknown): UploadJob {
  return {
    ...job,
    status: { status: "error", error },
  };
}
