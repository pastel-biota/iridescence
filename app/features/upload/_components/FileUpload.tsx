import { atom, useAtomValue, useSetAtom } from "jotai";
import { css } from "styled-system/css";
import { hstack } from "styled-system/patterns";

import { imageUploadDialogOpenAtom } from "../_dialog/image-upload/state";
import { uploadJobs } from "../state";
import { jobHandled } from "../types";

const uploadingAmountAtom = atom(
  (get) => get(uploadJobs).filter(jobHandled).length,
);
const totalAmountAtom = atom((get) => get(uploadJobs).length);

export const FileUpload = () => {
  const uploadingAmount = useAtomValue(uploadingAmountAtom);
  const totalAmount = useAtomValue(totalAmountAtom);

  const uploadDialogOpen = useSetAtom(imageUploadDialogOpenAtom);

  const cond = useAtomValue(uploadJobs);

  const handleClick = () => {
    uploadDialogOpen(true);
  };

  return (
    <div className={root}>
      {totalAmount > 0 && (
        <div className={status}>
          <span>アップロード中 ...</span>
          <span>
            {uploadingAmount}
            <span className={total}>/{totalAmount}</span>
          </span>
          <div
            className={css({
              width: "30vw",
              height: "20vw",
              position: "absolute",
              right: "16px",
              bottom: "16px",
              p: "16px",
              backgroundColor: "#fff9",
              zIndex: 1,
              overflow: "scroll",
            })}
          >
            <pre>{JSON.stringify(cond, undefined, 2)}</pre>
          </div>
        </div>
      )}
      <button className={addButton} onClick={handleClick}>
        追加
      </button>
    </div>
  );
};

const root = hstack({});

const status = hstack({
  border: "1px solid {colors.brand.background}",
  color: "colors.brand.background",
  px: "1.5em",
  py: "0.75em",
  borderRadius: "4px",
  fontFamily: "ja",
  lineHeight: "none",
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
