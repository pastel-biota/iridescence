import { irisQuery } from "~/api/iris/client";
import { mapPhoto } from "~/entities/photo/api/mappers";
import type { Photo } from "~/entities/photo/model";

type Filter = {
  tags?: string[];
};

type Page = {
  photos: Photo[];
  totalCount: number;
};

export function usePhotoList(filter: Filter = {}) {
  return irisQuery.useInfiniteQuery(
    "get",
    "/photos",
    {
      params: {
        query: {
          tags: filter.tags,
        },
      },
    },
    {
      pageParamName: "cursor",
      select: (data) => ({
        pages: data.pages.map(
          (page) =>
            ({
              photos: page.response.photos.map((photo) => mapPhoto(photo)),
              totalCount: page.response.total_count,
            }) satisfies Page,
        ),
        pageParams: data.pageParams,
      }),
      getNextPageParam: (lastPage) => lastPage.response.next_cursor ?? null,
      initialPageParam: null as string | null,
    },
  );
}

export function flattenPhotoListPages(pages: Page[]): Page {
  const photos = pages.flatMap((page) => page.photos);
  const totalCount = pages.reduce(
    (currentMax, page): number => Math.max(currentMax, page.totalCount),
    0,
  );

  return { photos, totalCount };
}
