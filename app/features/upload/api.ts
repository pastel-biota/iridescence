import { IRIS_BASE_URL } from "~/configs/client";
import {
  type FileUploadParameters,
  uploadFile,
} from "~/experts/xhr/upload-file";

import type { UploadConclusion } from "./types";

export async function uploadFileToIris(
  parameter: Omit<FileUploadParameters, "url">,
): Promise<UploadConclusion> {
  try {
    const upload = await uploadFile({
      ...parameter,
      url: new URL("/photos", IRIS_BASE_URL),
    });

    switch (upload.status) {
      case 201:
        return { status: "done", skipped: false };
      case 409:
        return { status: "done", skipped: true };
      default:
        return {
          status: "error",
          error: new Error(`HTTP Status code: ${upload.status.toString()}`),
        };
    }
  } catch (e) {
    return {
      status: "error",
      error: new Error("There was a connection error:", { cause: e }),
    };
  }
}
