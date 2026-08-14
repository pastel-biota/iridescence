import {
  type FC,
  type HTMLAttributes,
  type ReactEventHandler,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
} from "react";
import { Link, useNavigate } from "react-router";
import { css } from "styled-system/css";
import type { SystemStyleObject } from "styled-system/types";

type Props = {
  children: ReactNode;
  style: SystemStyleObject;
  href: string;
  tintColor?: string | undefined;
  ref?: RefObject<HTMLDialogElement | null>;
} & Omit<HTMLAttributes<HTMLDialogElement>, "className" | "onCancel" | "style">;

export const OverlayLayout: FC<Props> = ({
  children,
  style,
  href,
  tintColor = "white",
  ref: refFromProps,
  ...props
}) => {
  const navigate = useNavigate();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  const handleOnClose: ReactEventHandler<HTMLDialogElement> = (e) => {
    e.preventDefault();
    void navigate(href);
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
      <Link to={href} className={overlayLink} viewTransition preventScrollReset>
        <div
          className={overlay}
          style={{
            backgroundColor: `color-mix(#ffffff 77%, ${tintColor} 13%)`,
          }}
        />
      </Link>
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
});

const overlay = css({
  position: "absolute",
  inset: 0,
  backdropFilter: "blur(128px)",
});
