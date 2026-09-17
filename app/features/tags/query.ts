import type { UseQueryResult } from "@tanstack/react-query";

import { irisQuery } from "~/api/iris/client";
import type { Tags } from "~/entities/tags/model";

export function useTags(): UseQueryResult<Tags> {
  return irisQuery.useQuery(
    "get",
    "/tags",
    {},
    {
      staleTime: 5 * 60 * 1000,
      select: (data): Tags => {
        return {
          tags: data.response.tags.map((tag) => ({
            display: tag.display,
            groupDisplay: tag.group_display,
            ident: tag.ident,
            // Safety: API def has [string, string] as type but TypeScript thinks its string[]
            //         (I feel like not being readonly or const is widening the type)
            segments: tag.segments as [string, string],
            annotations: tag.annotations,
          })),
          tagGroups: data.response.tag_groups,
        };
      },
    },
  );
}
