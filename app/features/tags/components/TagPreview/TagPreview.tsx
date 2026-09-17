import { type FC, useState } from "react";
import { Link } from "react-router";
import { css, cva } from "styled-system/css";
import { flex, grid, vstack } from "styled-system/patterns";

import {
  getImageRenderOptionBySize,
  type ImageRenderOption,
} from "~/entities/photo/model";
import { useBasedOnResize } from "~/lib/use-on-resize";

import { GRID_PREVIEW_PHOTOS_BASE, GRID_PREVIEW_PHOTOS_LG } from "./constants";
import { useTagPreview } from "./query";

type Props = {
  tagName: string;
  nameJp: string;
  nameEn: string;
};

export const TagPreview: FC<Props> = ({ tagName, nameJp, nameEn }) => {
  const tagPreviewPhotos = useTagPreview(tagName);
  const tagPreviewPhotoLimit =
    useBasedOnResize(document.documentElement, (entry) => {
      return entry.contentRect.width >= 800
        ? GRID_PREVIEW_PHOTOS_LG
        : GRID_PREVIEW_PHOTOS_BASE;
    }) ?? GRID_PREVIEW_PHOTOS_LG;

  const [randomAngle, _] = useState(() => Math.random() * 6 - 3);

  if (tagPreviewPhotos.data === undefined) {
    return <p>Loading...</p>;
  }

  const coverImageSrc = tagPreviewPhotos.data.photos[0];
  const coverImage =
    coverImageSrc && getImageRenderOptionBySize(coverImageSrc, 480);

  const gridPreview = tagPreviewPhotos.data.photos
    .slice(1)
    .map((photo) => getImageRenderOptionBySize(photo, 64))
    .filter((photo): photo is ImageRenderOption => photo !== null)
    .slice(0, tagPreviewPhotoLimit);

  return (
    <Link to={`/t/${tagName}`} className="group">
      <article
        className={root({ empty: tagPreviewPhotos.data.totalCount === 0 })}
        style={{ "--cmp-cover-color": coverImage?.fallbackColor }}
      >
        {coverImage && (
          <img
            src={coverImage.image}
            alt={nameJp}
            className={cover}
            style={{
              transform: `rotate(${randomAngle.toString()}deg)`,
            }}
          />
        )}
        <hgroup className={nameSection}>
          <h2 className={nameJpText}>{nameJp}</h2>
          <p className={nameEnText}>{nameEn}</p>
        </hgroup>
        {tagPreviewPhotos.data.totalCount === 0 && (
          <p>まだ写真が登録されていません。</p>
        )}
        {tagPreviewPhotos.data.totalCount > 0 && (
          <ul className={photoGrid}>
            {gridPreview.map((photo, i) => (
              <li className={gridPreviewElement}>
                <img src={photo.image} alt="" className={gridPreviewPhoto} />
                {i == tagPreviewPhotoLimit - 1 && (
                  <span className={gridPreviewEllipsis}>
                    +{tagPreviewPhotos.data.totalCount - tagPreviewPhotoLimit}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Link>
  );
};

const root = cva({
  base: grid.raw({
    gridTemplateColumns: "minmax(80px, 1fr) 2fr",
    gridTemplateRows: "auto 1fr",
    gap: {
      base: "12px 5%",
      sm: "24px 5%",
    },
    alignItems: "start",
    width: "100%",
    padding: "8px",
    borderRadius: "8px",
    backgroundColor:
      "color-mix(in oklch, var(--cmp-cover-color) 10%, transparent 90%)",
    _groupHover: {
      backgroundColor:
        "color-mix(in oklch, var(--cmp-cover-color) 20%, transparent 80%)",
    },
    _groupFocus: {
      backgroundColor:
        "color-mix(in oklch, var(--cmp-cover-color) 20%, transparent 80%)",
    },
    transition: "background-color 100ms",
  }),
  variants: {
    empty: {
      true: {
        border:
          "2px solid color-mix(in oklch, {colors.brand.primary} 20%, transparent 80%)",
        height: "100%",
        gridTemplateColumns: "1fr",
        "--cmp-cover-color": "#0003",
        padding: "16px",
      },
    },
  },
});

const cover = css({
  gridRow: "1 / 3",
  aspectRatio: "1",
  minHeight: "0",
  scale: "0.95",
  objectFit: "cover",
  marginBlock: "auto",
});

const nameSection = vstack({
  borderLeft: "8px solid var(--cmp-cover-color)",
  paddingLeft: "16px",
  alignItems: "start",
  gap: 0,
});

const nameJpText = css({
  fontFamily: "ja",
  fontSize: {
    base: "1.3rem",
    sm: "1.6rem",
  },
  lineHeight: "long",
});

const nameEnText = css({
  fontFamily: "en",
  fontSize: {
    base: "1.0rem",
    sm: "1.2rem",
  },
  lineHeight: "long",
});

const photoGrid = grid({
  gridTemplateColumns: {
    base: "repeat(auto-fill, 48px)",
    md: "repeat(auto-fill, 64px)",
  },
  width: "100%",
  gap: {
    base: "2px",
    md: "4px",
  },
});

const gridPreviewElement = css({
  aspectRatio: 1,
  position: "relative",
});

const gridPreviewPhoto = css({
  aspectRatio: 1,
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const gridPreviewEllipsis = flex({
  position: "absolute",
  inset: 0,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: `
    color-mix(
      in oklch,
      color-mix(in oklch, var(--cmp-cover-color) 45%, #000000 50%),
      transparent 5%
    )
  `,
  color: "white",
});
