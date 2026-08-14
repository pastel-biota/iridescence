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
  borderRadius: "8px",
  blur: "128px",
  backdropFilter: "blur(128px)",
  zIndex: 1,
  overflowY: "scroll",
  left: "8px",
  right: "8px",
  width: "auto",
  maxHeight: "40vh",
  p: "1em 1em",
  _sm: {
    right: "32px",
    width: "50vw",
    maxHeight: "30vh",
  },
});
