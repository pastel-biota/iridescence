import type { UseQueryResult } from "@tanstack/react-query";

import { irisQuery } from "~/api/iris/client";

export type Tags = {
  tags: TagDescriptions[];
  tagGroups: TagGroupDescriptions[];
};

export type TagDescriptions = {
  display: string;
  groupDisplay?: string | null;
  ident: string;
  segments: [string, string];
};

export type TagGroupDescriptions = {
  display: string;
  name: string;
};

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
          })),
          tagGroups: data.response.tag_groups,
        };
      },
    },
  );
}
