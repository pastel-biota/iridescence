type Parameter = {
  abort: AbortSignal;
  file: File;
  onProgress: (progress: FileUploadProgress) => void;
};

export type FileUploadProgress = {
  uploaded: number;
  contentLength: number;
  ratio: number;
};

export async function uploadFile(parameter: Parameter): Promise<void> {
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

  const fileUploadCompletePromise = new Promise<void>((resolve, reject) => {
    request.addEventListener("readystatechange", () => {
      if (request.readyState === XMLHttpRequest.DONE) {
        resolve();
      }
    });
    request.addEventListener("error", (err) => {
      reject(new Error("Error during file upload", { cause: err }));
    });
    request.addEventListener("timeout", (err) => {
      reject(new Error("Timeout during file upload", { cause: err }));
    });
  });

  request.open("POST", "http://home-prime.akita-koi.ts.net:8000/upload");
  await connectionPromise;

  request.send(parameter.file);
  await fileUploadCompletePromise;
}
