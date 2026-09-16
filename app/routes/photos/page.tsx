import { useCallback } from "react";
import { Outlet } from "react-router";

import { IRIDESCENCE_BASE_URL } from "~/configs/client";
import { PhotoShowCase } from "~/features/photo/components/PhotoShowcase/PhotoShowcase";
import {
  flattenPhotoListPages,
  usePhotoList,
} from "~/features/photo/query/photo-list";
import { PictureGalleryLayout } from "~/layouts/PictureGalleryLayout";

import type { Route } from "./+types/page";

export function meta(_args: Route.MetaArgs) {
  return [
    { property: "og:url", content: `${IRIDESCENCE_BASE_URL}/photos/` },
    { property: "og:title", content: "Iris // Photobook" },
    {
      property: "og:description",
      content: "A collection of things I thought banger",
    },
    { name: "description", content: "A collection of things I thought banger" },
    { property: "og:type", content: "website" },
  ];
}

export default function Index() {
  const { data, fetchNextPage } = usePhotoList();

  const handleMore = useCallback(() => {
    void fetchNextPage();
  }, [fetchNextPage]);

  const photos = data && flattenPhotoListPages(data.pages);

  return (
    <PictureGalleryLayout currentPathname="/photos">
      <title>Iris // Photobook</title>

      {/* Image detail overlay comes to here */}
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
