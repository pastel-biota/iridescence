import { useAtom } from "jotai";
import {
  type ChangeEventHandler,
  type DragEventHandler,
  useMemo,
  useRef,
} from "react";
import { css } from "styled-system/css";
import { flex, vstack } from "styled-system/patterns";

import { knownRawExtensions } from "~/entities/photo/model";
import { InputFile } from "~/experts/dom/components/InputFile";
import { usePhotoUpload } from "~/features/upload/state";
import { DialogLayout } from "~/layouts/DialogLayout";

import { imageUploadDialogOpenAtom } from "./state";

export function ImageUploadDialog() {
  const ref = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useAtom(imageUploadDialogOpenAtom);

  const abort = useMemo(() => new AbortController(), []);
  const photoUpload = usePhotoUpload(abort.signal);

  const handleDropOver: DragEventHandler = (e) => {
    const fileItems = [...e.dataTransfer.items].filter(
      (item) => item.kind === "file",
    );
    if (fileItems.length > 0) {
      e.preventDefault();
      if (fileItems.some((item) => item.type.startsWith("image/"))) {
        e.dataTransfer.dropEffect = "copy";
      } else {
        e.dataTransfer.dropEffect = "none";
      }
    }
  };

  const handleDrop: DragEventHandler = (e) => {
    const files = [...e.dataTransfer.items]
      .filter((item) => item.kind === "file")
      .map((item) => item.getAsFile())
      .filter((item): item is File => item !== null);

    const images = files.filter((file) => file.type.startsWith("image/"));

    if (images.length === 0) {
      return;
    }

    e.preventDefault();

    if (images.length < files.length) {
      const acknowledged = confirm(
        `ドロップされたファイル (${files.length.toString()} 個) の中に画像ではないファイルが含まれていました。` +
          "image/* MIME タイプ以外のファイルは処理できません (RAW 画像は image/* のはずです)。\n" +
          "\n" +
          `ドロップされたうち、${images.length.toString()} 個の画像ファイルのみ追加しますか?`,
      );

      if (!acknowledged) {
        return;
      }
    }

    photoUpload.registerUpload(images);
    ref.current?.requestClose();
  };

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

  const allowedFileTypes = [
    "image/*",
    ...knownRawExtensions.map((ext) => `*.${ext}`),
  ].join(";");

  return (
    <DialogLayout open={open} onClose={handleClose} style={root} ref={ref}>
      <form className={form}>
        <label
          className={fileField}
          onDragOver={handleDropOver}
          onDrop={handleDrop}
        >
          <InputFile
            className={actualInput}
            onCancel={handleCancel}
            accept={allowedFileTypes}
            multiple
            onChange={handleFileSelected}
          />
          <div className={border} />
          <h2 className={panelTitle}>
            写真を
            <wbr />
            アップロード
            <wbr />
            します
          </h2>
          <p className={interactionDescription}>
            こちらをクリックして
            <wbr />
            ファイルを選択するか
            <wbr />
            ファイルを
            <wbr />
            ドロップしてください
          </p>
          <aside className={behaviorDescription}>
            複数のファイルを同時に
            <wbr />
            アップロードできます。
            <wbr />
            順番にアップロード
            <wbr />
            されます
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
  width: "95%",
  height: "95%",
  sm: {
    width: "80%",
    height: "60%",
  },
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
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
  overflowWrap: "anywhere",
  wordBreak: "keep-all",
  whiteSpace: "nowrap",
});

const interactionDescription = css({
  fontFamily: "ja",
  fontSize: "1em",
  color: "brand.background",
  lineHeight: "normal",
  textAlign: "center",
  overflowWrap: "anywhere",
  wordBreak: "keep-all",
  whiteSpace: "nowrap",
});

const behaviorDescription = css({
  fontFamily: "ja",
  fontSize: "1em",
  color: "brand.identity",
  lineHeight: "normal",
  textAlign: "center",
  overflowWrap: "anywhere",
  wordBreak: "keep-all",
  whiteSpace: "nowrap",
});

const actualInput = css({
  display: "none",
});
