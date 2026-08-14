import {
  type FC,
  type HTMLAttributes,
  type ReactEventHandler,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
} from "react";
import { css } from "styled-system/css";
import type { SystemStyleObject } from "styled-system/types";

type Props = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  style: SystemStyleObject;
  tintColor?: string | undefined;
  ref?: RefObject<HTMLDialogElement | null>;
} & Omit<HTMLAttributes<HTMLDialogElement>, "className" | "onCancel" | "style">;

export const DialogLayout: FC<Props> = ({
  open,
  onClose,
  children,
  style,
  tintColor = "white",
  ref: refFromProps,
  ...props
}) => {
  const ref = useRef<HTMLDialogElement>(null);

  console.log("Render: ", { open });

  useEffect(() => {
    const dialog = ref.current;

    console.log({ open });

    if (open) {
      dialog?.showModal();
    } else {
      dialog?.close();
    }
  }, [open]);

  const handleOnClose: ReactEventHandler<HTMLElement> = (e) => {
    e.preventDefault();
    onClose();
  };

  if (style.display !== undefined) {
    // The content is technically rendered at all times, so without this
    // the dialog is displayed continuously.
    throw new Error(
      "OverlayLayout's root element must not be set (should be `display: none` according to the User agent style sheet.)",
    );
  }

  return (
    <dialog
      className={css(root, style)}
      ref={(elem) => {
        ref.current = elem;
        if (refFromProps !== undefined) {
          refFromProps.current = elem;
        }
      }}
      onCancel={handleOnClose}
      {...props}
    >
      <button onClick={handleOnClose} className={overlayLink}>
        <div
          className={overlay}
          style={{
            backgroundColor: `color-mix(#ffffff 77%, ${tintColor} 13%)`,
          }}
        />
      </button>
      {children}
    </dialog>
  );
};

const root = css.raw({
  // brand new stacking context
  transform: "translate(0px)",
  position: "fixed",
  inset: 0,
  zIndex: 1,
  width: "100%",
  height: "100%",
  maxWidth: "none",
  maxHeight: "none",
  backgroundColor: "transparent",
  paddingX: {
    base: "4px",
    sm: "3vw",
  },
  paddingY: {
    base: "4px",
    sm: "40px",
  },
});

const overlayLink = css({
  position: "absolute",
  inset: 0,
  zIndex: -1,
  cursor: "pointer",
});

const overlay = css({
  position: "absolute",
  inset: 0,
  backdropFilter: "blur(128px)",
});
