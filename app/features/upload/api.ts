import { IRIS_BASE_URL } from "~/configs/client";
import {
  type FileUploadParameters,
  uploadFile,
} from "~/experts/xhr/upload-file";

import type { UploadConclusion } from "./types";

export async function uploadFileToIris(
  endpoint: "new-photo" | "related-file",
  parameter: Omit<FileUploadParameters, "url" | "method">,
): Promise<UploadConclusion> {
  try {
    const upload = await uploadFile({
      ...parameter,
      url:
        endpoint === "new-photo"
          ? new URL("/photos", IRIS_BASE_URL)
          : new URL("/photos/file", IRIS_BASE_URL),
      method: endpoint === "new-photo" ? "POST" : "PUT",
    });

    switch (upload.status) {
      case 200:
      case 201:
        return { status: "done", skipped: false };
      case 304:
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
