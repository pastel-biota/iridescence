import { atom, useAtomValue, useSetAtom } from "jotai";
import { css } from "styled-system/css";
import { hstack, vstack } from "styled-system/patterns";

import { imageUploadDialogOpenAtom } from "../_dialog/image-upload/state";
import { uploadJobs } from "../state";
import { jobHandled } from "../types";
import { UploadStatus } from "./upload-status/UploadStatus";

const uploadingAmountAtom = atom(
  (get) => get(uploadJobs).filter(jobHandled).length,
);
const totalAmountAtom = atom((get) => get(uploadJobs).length);

export const FileUpload = () => {
  const uploadingAmount = useAtomValue(uploadingAmountAtom);
  const totalAmount = useAtomValue(totalAmountAtom);

  const uploadDialogOpen = useSetAtom(imageUploadDialogOpenAtom);

  const handleClick = () => {
    uploadDialogOpen(true);
  };

  return (
    <div className={root}>
      {totalAmount > 0 && (
        <div className={`${statusSection} group`}>
          <div className={status}>
            <span className={uploadingText}>アップロード中 ...</span>
            <span>
              {uploadingAmount}
              <span className={total}>/{totalAmount}</span>
            </span>
          </div>
          <div className={`peer ${padding}`} />
          <div className={uploadStatus}>
            <UploadStatus />
          </div>
        </div>
      )}
      <button className={addButton} onClick={handleClick}>
        追加
      </button>
    </div>
  );
};

const root = hstack({
  alignItems: "start",
});

const statusSection = vstack({
  gap: "0",
});

const status = hstack({
  border: "1px solid {colors.brand.background}",
  color: "brand.identity",
  px: "1.5em",
  py: "0.75em",
  borderRadius: "4px",
  fontFamily: "ja",
  lineHeight: "none",
});

const uploadStatus = css({
  _groupHover: {
    display: "block",
  },
  _peerHover: {
    display: "block",
  },
  display: "none",
  height: "0px",
  overflow: "visible",
  transition: "200ms display",
});

const uploadingText = css({
  display: "none",
  _sm: {
    display: "inline",
  },
});

const padding = css({
  paddingTop: "16px",
  backgroundColor: "white",
});

const addButton = css({
  background: "brand.background",
  color: "white",
  px: "1.5em",
  py: "0.75em",
  borderRadius: "4px",
  fontFamily: "ja",
  lineHeight: "none",
  cursor: "pointer",
});

const total = css({
  fontSize: "0.8em",
});
