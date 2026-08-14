import { useAtomValue } from "jotai/react";
import type { FC } from "react";
import { css } from "styled-system/css";
import { hstack, vstack } from "styled-system/patterns";

import { uploadJobs } from "~/features/upload/state";
import type { UploadJob } from "~/features/upload/types";

export const FileUploadStatus: FC = () => {
  const uploadJobsValue = useAtomValue(uploadJobs);

  return (
    <ul className={root}>
      {uploadJobsValue.map((job) => (
        <FileUploadEntry job={job} key={job.id} />
      ))}
    </ul>
  );
};

type Props = {
  job: UploadJob;
};

const FileUploadEntry: FC<Props> = ({ job }) => {
  return (
    <li className={entry}>
      <span className={fileName}>{job.file.name}</span>
      <FileUploadEntryStatus job={job} />
    </li>
  );
};

const FileUploadEntryStatus: FC<Props> = ({ job }) => {
  switch (job.status.status) {
    case "queued":
      return <span className={fileStatus}>順番待ち中です</span>;
    case "uploading": {
      const cssRatio = `${(job.status.progress * 100).toString()}%`;
      const displayRatio = `${((job.status.progress * 1000) / 10).toFixed(1)}%`;
      return (
        <span className={fileStatus}>
          <div className={progressBar}>
            <div
              className={progressBarDone}
              style={{ "--c-ratio": cssRatio }}
            />
          </div>
          <span className={ratio}>{displayRatio}</span>
        </span>
      );
    }
    case "done":
      if (job.status.skipped) {
        return <span className={fileStatus}>すでに追加済みでした</span>;
      }
      return <span className={fileStatus}>完了しました</span>;
    case "error":
      return <span className={fileStatus}>アップロードできませんでした</span>;
  }
};

const root = vstack({
  alignItems: "stretch",
  gap: "8px",
});
const entry = hstack({
  justifyContent: "space-between",
  borderBottom: "1px solid {colors.brand.light}",
  paddingBottom: "8px",
  _lastOfType: {
    borderBottom: "none",
  },
});

const fileName = css({
  fontFamily: "metrics",
});

const fileStatus = hstack({
  width: "50%",
  justifyContent: "end",
});

const progressBar = css({
  width: "100%",
  height: "5px",
  backgroundColor: "brand.light",
  borderRadius: "2px",
});

const progressBarDone = css({
  width: `var(--c-ratio)`,
  backgroundColor: "brand.background",
  transition: "200ms width",
  height: "5px",
  borderRadius: "2px",
});

const ratio = css({
  fontFamily: "metrics",
  width: "4.5em",
});
