export type FileUploadParameters = {
  abort: AbortSignal;
  file: File;
  url: URL;
  method: "POST" | "PUT";
  onProgress: (progress: FileUploadProgress) => void;
};

export type FileUploadProgress = {
  uploaded: number;
  contentLength: number;
  ratio: number;
};

export type UploadFileResult = {
  result: "okay";
  status: number;
  response: unknown;
};

export async function uploadFile(
  parameter: FileUploadParameters,
): Promise<UploadFileResult> {
  // fetch function does not expose that much of lifecycle event,
  // but we want to have that so we use XHR
  const request = new XMLHttpRequest();

  request.upload.addEventListener("progress", (e) => {
    parameter.onProgress({
      uploaded: e.loaded,
      contentLength: e.total,
      ratio: e.loaded / e.total,
    });
  });

  const connectionPromise = new Promise<void>((resolve, reject) => {
    request.addEventListener("readystatechange", () => {
      if (request.readyState === XMLHttpRequest.OPENED) {
        resolve();
      }
    });
    request.addEventListener("error", (err) => {
      reject(new Error("Error during connection", { cause: err }));
    });
    request.addEventListener("timeout", (err) => {
      reject(new Error("Timeout during connection", { cause: err }));
    });
  });

  const fileUploadCompletePromise = new Promise<UploadFileResult>(
    (resolve, reject) => {
      request.addEventListener("load", () => {
        if (request.readyState === XMLHttpRequest.DONE) {
          const text = request.response as unknown;
          if (typeof text !== "string") {
            throw new Error(
              "Expected the response as the string, but it was not (XMLHttpRequest.responseType !== 'text'?)",
            );
          }

          resolve({
            result: "okay",
            response: JSON.parse(text),
            status: request.status,
          });
        }
      });
      request.addEventListener("error", (err) => {
        reject(new Error("Error during file upload", { cause: err }));
      });
      request.addEventListener("timeout", (err) => {
        reject(new Error("Timeout during file upload", { cause: err }));
      });
    },
  );

  const formData = new FormData();
  formData.append("file", parameter.file);

  request.open(parameter.method, parameter.url);
  request.withCredentials = true;
  request.responseType = "text";
  await connectionPromise;

  request.send(formData);

  return await fileUploadCompletePromise;
}
