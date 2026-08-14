import { css } from "styled-system/css";

import { FileUploadStatus } from "./_components/FileUploadStatus";

export const UploadStatus = () => {
  return (
    <div className={root}>
      <FileUploadStatus />
    </div>
  );
};

const root = css({
  position: "absolute",
  backgroundColor: "#ffffffdd",
  p: "1em 1em",
  borderRadius: "8px",
  blur: "128px",
  backdropFilter: "blur(128px)",
  width: "50vw",
  right: "32px",
  zIndex: 1,
  maxHeight: "30vh",
  overflowY: "scroll",
});
