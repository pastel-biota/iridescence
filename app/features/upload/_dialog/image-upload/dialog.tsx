import { useAtom } from "jotai";
import { type ChangeEventHandler, useMemo, useRef } from "react";
import { css } from "styled-system/css";
import { flex, vstack } from "styled-system/patterns";

import { InputFile } from "~/experts/dom/components/InputFile";
import { usePhotoUpload } from "~/features/upload/state";
import { DialogLayout } from "~/layouts/DialogLayout";

import { imageUploadDialogOpenAtom } from "./state";

export function ImageUploadDialog() {
  const ref = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useAtom(imageUploadDialogOpenAtom);

  const abort = useMemo(() => new AbortController(), []);
  const photoUpload = usePhotoUpload(abort.signal);

  const handleClose = () => {
    setOpen(false);
  };

  const handleCancel = (e: Event) => {
    // This pops until the dialog's onCancel without this
    e.stopPropagation();
  };

  const handleFileSelected: ChangeEventHandler<HTMLInputElement> = (e) => {
    if (e.currentTarget.files === null) {
      console.log("Probably nothing was selected?");
      return;
    }

    photoUpload.registerUpload([...e.currentTarget.files]);
    ref.current?.requestClose();
  };

  console.log("Parent Render: ", { open });

  return (
    <DialogLayout open={open} onClose={handleClose} style={root} ref={ref}>
      <form className={form}>
        <label className={fileField}>
          <InputFile
            className={actualInput}
            onCancel={handleCancel}
            accept="image/*"
            multiple
            onChange={handleFileSelected}
          />
          <div className={border} />
          <h2 className={panelTitle}>写真をアップロードします</h2>
          <p className={interactionDescription}>
            こちらをクリックしてファイルを選択するか
            <br />
            ファイルをドロップしてください
          </p>
          <aside className={behaviorDescription}>
            複数のファイルを同時にアップロードできます。順番にアップロードされます
          </aside>
        </label>
      </form>
    </DialogLayout>
  );
}

const root = css.raw({
  _open: {
    display: "flex",
  },
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
});

const form = flex({
  width: "80%",
  height: "60%",
  alignItems: "center",
  justifyContent: "center",
});

const fileField = vstack({
  position: "relative",
  width: "100%",
  height: "100%",
  backgroundColor: "white",
  borderRadius: "8px",
  justifyContent: "center",
  gap: "32px",
  padding: "32px",
});

const border = css({
  "--dash": "16px",
  "--gap": "12px",
  "--thickness": "2px",
  "--pattern-size": "calc(var(--dash) + var(--gap))",
  position: "absolute",
  inset: "32px",
  background: `
    repeating-linear-gradient(
      90deg,
      {colors.brand.light} 0 var(--dash),
      transparent var(--dash) var(--pattern-size)
    )
    top / 100% var(--thickness) no-repeat,

    repeating-linear-gradient(
      90deg,
      {colors.brand.light} 0 var(--dash),
      transparent var(--dash) var(--pattern-size)
    )
    bottom / 100% var(--thickness) no-repeat,

    repeating-linear-gradient(
      180deg,
      {colors.brand.light} 0 var(--dash),
      transparent var(--dash) var(--pattern-size)
    )
    left / var(--thickness) 100% no-repeat,

    repeating-linear-gradient(
      180deg,
      {colors.brand.light} 0 var(--dash),
      transparent var(--dash) var(--pattern-size)
    )
    right / var(--thickness) 100% no-repeat
  `,
  cursor: "pointer",
});

const panelTitle = css({
  fontFamily: "ja",
  fontSize: "1.5em",
  color: "brand.background",
  lineHeight: "normal",
});

const interactionDescription = css({
  fontFamily: "ja",
  fontSize: "1em",
  color: "brand.background",
  lineHeight: "normal",
  textAlign: "center",
});

const behaviorDescription = css({
  fontFamily: "ja",
  fontSize: "1em",
  color: "brand.identity",
  lineHeight: "normal",
  textAlign: "center",
});

const actualInput = css({
  display: "none",
});
