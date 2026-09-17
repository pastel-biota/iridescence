import { type FC, type ReactNode } from "react";
import { Link } from "react-router";
import { css, cva } from "styled-system/css";
import { hstack } from "styled-system/patterns";

import { isShownInTab } from "~/entities/tags/model";
import { useTags } from "~/features/tags/query";

import { MainLayout } from "./MainLayout";

type Props = {
  currentPathname: string;
  children: ReactNode;
};

export const PictureGalleryLayout: FC<Props> = ({
  children,
  currentPathname,
}) => {
  const knownTags = useTags();

  const links = [
    { id: "home", href: "/", label: "ホーム" },
    { id: "all", href: "/photos", label: "ぜんぶ" },
    ...(knownTags.data?.tagGroups ?? [])
      .filter((tagGroup) => isShownInTab(tagGroup))
      .map((tagGroup) => ({
        id: tagGroup.name,
        href: `/t/${tagGroup.name}`,
        label: tagGroup.display,
      })),
  ];

  return (
    <MainLayout>
      <nav className={tagGroupNavRoot}>
        <ul className={tagGroupNav}>
          {links.map((link) => (
            <li>
              <Link
                to={link.href}
                className={tagGroupLink({
                  active: link.href === currentPathname,
                })}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </MainLayout>
  );
};

const tagGroupNavRoot = css({
  width: "100%",
  overflowX: "auto",
  paddingBottom: "8px",
  borderBottom: "2px dotted {colors.brand.primary}",
  fontFamily: "ja",
});

const tagGroupNav = hstack({
  paddingInline: "24px",
  gap: "36px",
});

const tagGroupLink = cva({
  base: {
    fontFamily: "ja",
    lineHeight: "none",
    paddingX: "4px",
    textWrap: "nowrap",
    _hover: {
      borderBottom: "1px solid black",
    },
    _focus: {
      borderBottom: "1px solid black",
    },
  },
  variants: {
    active: {
      true: {
        color: "brand.identity",
        borderBottomColor: "brand.identity",
        borderBottom: "1px solid black",
      },
    },
  },
});
