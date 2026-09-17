import { useMemo } from "react";
import { css } from "styled-system/css";
import { grid } from "styled-system/patterns";

import { isPickedUpInMain } from "~/entities/tags/model";
import { TagPreview } from "~/features/tags/components/TagPreview/TagPreview";
import { useTags } from "~/features/tags/query";
import { PictureGalleryLayout } from "~/layouts/PictureGalleryLayout";

import type { Route } from "./+types/home";

export default function Home(_: Route.ComponentProps) {
  const knownTags = useTags();

  const selectedTags = useMemo(() => {
    if (knownTags.data === undefined) {
      return undefined;
    }

    const pickedUp = knownTags.data.tags.filter((tag) => isPickedUpInMain(tag));
    pickedUp.sort((a, b) => a.ident.localeCompare(b.ident));

    return pickedUp;
  }, [knownTags.data]);

  return (
    <PictureGalleryLayout currentPathname="/">
      {selectedTags === undefined ? (
        <p>Loading...</p>
      ) : (
        <nav className={root}>
          <ul className={tagPreviewList}>
            {selectedTags.map((tag) => (
              <li key={tag.ident} className={css({ width: "100%" })}>
                <TagPreview
                  tagName={tag.ident}
                  nameJp={tag.display}
                  nameEn={tag.ident}
                />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </PictureGalleryLayout>
  );
}

const root = css({
  width: "100%",
});

const tagPreviewList = grid({
  gridTemplateColumns: {
    base: "1fr",
    xl: "repeat(2, 1fr)",
  },
  paddingInline: {
    base: "8px",
    sm: "0px",
  },
  gap: "16px 16px",
  marginTop: "32px",
  width: "100%",
  alignItems: "stretch",
});
