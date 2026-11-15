import { knownRawExtensions } from "~/entities/photo/model";

export type UploadJob = {
  id: string;
  raw: boolean;
  file: File;
  status: UploadStatus;
};

export type UploadStatus =
  | { status: "queued"; retry: number }
  | { status: "uploading"; progress: number; retry: number }
  | { status: "done"; skipped: boolean }
  | { status: "error"; error: unknown };

export type UploadConclusion = Extract<
  UploadStatus,
  { status: "done" | "error" }
>;

export function newJobForFile(file: File): UploadJob {
  return {
    id: Math.random().toString(),
    raw: knownRawExtensions.some((ext) =>
      file.name.toLowerCase().endsWith(ext),
    ),
    file,
    status: { status: "queued", retry: 0 },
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
  if (job.status.status !== "queued") {
    throw new Error("The job to be started is not queued");
  }

  return {
    ...job,
    status: { status: "uploading", progress: 0, retry: job.status.retry },
  };
}

export function progressOnJob(job: UploadJob, progress: number): UploadJob {
  if (job.status.status !== "queued" && job.status.status !== "uploading") {
    throw new Error("The progressing job is not in uploading");
  }

  return {
    ...job,
    status: { status: "uploading", progress, retry: job.status.retry },
  };
}

export function completeJob(
  job: UploadJob,
  conclusion: UploadConclusion,
): UploadJob {
  if (job.status.status !== "queued" && job.status.status !== "uploading") {
    throw new Error("The completed job is not in uploading");
  }

  if (conclusion.status === "done") {
    return {
      ...job,
      status: conclusion,
    };
  }

  if (job.status.retry >= 4) {
    return {
      ...job,
      status: conclusion,
    };
  } else {
    return {
      ...job,
      status: {
        status: "queued",
        retry: job.status.retry + 1,
      },
    };
  }
}

export function retryJob(job: UploadJob): UploadJob {
  if (job.status.status !== "uploading") {
    throw new Error("The retried job is not in uploading");
  }

  return {
    ...job,
    status: { status: "queued", retry: job.status.retry + 1 },
  };
}

export function failJob(job: UploadJob, error: unknown): UploadJob {
  return {
    ...job,
    status: { status: "error", error },
  };
}
