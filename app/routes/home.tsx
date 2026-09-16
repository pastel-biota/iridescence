import { useMemo } from "react";
import { css } from "styled-system/css";
import { grid } from "styled-system/patterns";

import { TagPreview } from "~/features/tags/components/TagPreview/TagPreview";
import { useTags } from "~/features/tags/query";
import { PictureGalleryLayout } from "~/layouts/PictureGalleryLayout";
import { shuffle } from "~/lib/shuffle";

import type { Route } from "./+types/home";

// TODO: Make this able to be specified from the tag definition itself;
const pickedUpTags = [
  "flower/nemophila",
  "sky/sunset",
  "subject/plants",
  "subject/sky",
];

export default function Home(_: Route.ComponentProps) {
  const knownTags = useTags();

  const selectedTags = useMemo(() => {
    if (knownTags.data === undefined) {
      return undefined;
    }

    return shuffle(knownTags.data.tags)
      .filter((tag) => pickedUpTags.includes(tag.ident))
      .slice(0, 10);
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
