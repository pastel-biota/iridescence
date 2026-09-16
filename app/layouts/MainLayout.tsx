import type { FC, ReactNode } from "react";
import { css } from "styled-system/css";
import { hstack, vstack } from "styled-system/patterns";

import { FileUpload } from "~/features/upload/_components/FileUpload";

type Props = {
  children: ReactNode;
};

export const MainLayout: FC<Props> = ({ children }) => {
  return (
    <div className={root}>
      <header className={header}>
        <hgroup className={logo}>
          <h1 className={logoServiceName}>Iris</h1>
          <p className={logoServiceType}>Photobook</p>
        </hgroup>
        <FileUpload />
      </header>
      {children}
    </div>
  );
};

const root = vstack({
  paddingX: {
    base: 4,
    sm: 96,
  },
  paddingY: {
    base: 24,
    sm: 64,
  },
  gap: {
    base: 12,
    sm: 32,
  },
  alignItems: "start",
  maxWidth: "2000px",
  marginInline: "auto",
});

const header = hstack({
  width: "100%",
  alignItems: "start",
  justifyContent: "space-between",
  paddingX: {
    base: 16,
    sm: 0,
  },
});

const logo = vstack({
  fontFamily: "en",
  alignItems: "start",
  gap: 0,
});

const logoServiceName = css({
  fontSize: "36px",
  color: "brand.background",
  fontWeight: "bold",
  lineHeight: "short",
  fontFeatureSettings: "'ss03' on",
});

const logoServiceType = css({
  fontSize: "16px",
  color: "brand.background",
  fontWeight: "bold",
  lineHeight: "short",
});
