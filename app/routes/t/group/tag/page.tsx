import { useCallback, useMemo } from "react";
import { Outlet } from "react-router";
import { css } from "styled-system/css";
import { vstack } from "styled-system/patterns";

import { PhotoShowCase } from "~/features/photo/components/PhotoShowcase/PhotoShowcase";
import {
  flattenPhotoListPages,
  usePhotoList,
} from "~/features/photo/query/photo-list";
import { useTags } from "~/features/tags/query";
import { PictureGalleryLayout } from "~/layouts/PictureGalleryLayout";

import type { Route } from "./+types/page";

export default function TagGroupPage({ params }: Route.ComponentProps) {
  const knownTags = useTags();
  const tag = useMemo(
    () =>
      knownTags.data?.tags.find(
        (tag) =>
          tag.segments[0] === params.group && tag.segments[1] === params.tag,
      ),
    [knownTags.data?.tags, params.group, params.tag],
  );

  const { data, fetchNextPage } = usePhotoList({
    tags: tag && [tag.ident],
  });

  const handleMore = useCallback(() => {
    void fetchNextPage();
  }, [fetchNextPage]);

  const photos = data && flattenPhotoListPages(data.pages);

  if (tag === undefined) {
    return "Loading...";
  }

  return (
    <PictureGalleryLayout currentPathname={`/t/${params.group}/${params.tag}`}>
      <hgroup className={nameSection}>
        <h1>
          <span className={groupNameJpText}>{tag.groupDisplay}/</span>
          <span className={nameJpText}>{tag.display}</span>
        </h1>
        <p className={nameEnText}>{tag.ident}</p>
      </hgroup>
      <Outlet />
      {photos != null && (
        <PhotoShowCase
          photos={photos.photos}
          totalCount={photos.totalCount}
          onMoreRequested={handleMore}
        />
      )}
    </PictureGalleryLayout>
  );
}

const nameSection = vstack({
  borderLeft: "8px solid var(--cmp-cover-color)",
  alignItems: "start",
  gap: 0,
  marginTop: "32px",
  marginLeft: {
    base: "8px",
    sm: 0,
  },
});

const groupNameJpText = css({
  fontFamily: "ja",
  fontSize: {
    base: "1.3rem",
    sm: "1.6rem",
  },
  lineHeight: "long",
  opacity: "60%",
});

const nameJpText = css({
  fontFamily: "ja",
  fontSize: {
    base: "1.8rem",
    sm: "2.2rem",
  },
  fontWeight: "bold",
  lineHeight: "long",
});

const nameEnText = css({
  fontFamily: "en",
  fontSize: {
    base: "1rem",
    sm: "1.2rem",
  },
  lineHeight: "long",
});
