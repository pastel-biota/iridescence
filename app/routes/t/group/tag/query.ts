import { irisQuery } from "~/api/iris/client";
import { mapPhoto } from "~/entities/photo/api/mappers";

export function usePhotoList(tagIdent: string) {
  return irisQuery.useInfiniteQuery(
    "get",
    "/photos",
    {
      params: {
        query: {
          tags: [tagIdent],
        },
      },
    },
    {
      pageParamName: "cursor",
      select: (data) => ({
        pages: data.pages.map((page) => ({
          photos: page.response.photos.map((photo) => mapPhoto(photo)),
          totalCount: page.response.total_count,
        })),
        pageParams: data.pageParams,
      }),
      getNextPageParam: (lastPage) => lastPage.response.next_cursor ?? null,
      initialPageParam: null as string | null,
    },
  );
}
