import { irisQuery } from "~/api/iris/client";
import { mapPhoto } from "~/entities/photo/api/mappers";

import { GRID_PREVIEW_PHOTOS_LG } from "./constants";

export function useTagPreview(tagIdentifier: string) {
  return irisQuery.useQuery(
    "get",
    "/photos",
    {
      params: {
        query: {
          tags: [tagIdentifier],
          size: GRID_PREVIEW_PHOTOS_LG + 1,
          order: "random",
        },
      },
    },
    {
      // The returned image always changes, so it would be a bit noisy experience
      // if it's refetched every time
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      select: (photo) => ({
        photos: photo.response.photos.map((photo) => mapPhoto(photo)),
        totalCount: photo.response.total_count,
      }),
    },
  );
}
