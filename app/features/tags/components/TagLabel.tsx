import { type FC } from "react";
import { Link } from "react-router";
import { flex, hstack } from "styled-system/patterns";

import type { TagDescriptions } from "~/entities/tags/model";

import { useTags } from "../query";

type Props = {
  tag: string;
  tintColor?: string;
};

export const TagLabel: FC<Props> = ({ tag, tintColor }) => {
  const tags = useTags();
  const matchedTag = tags.data && findMatchingTag(tags.data.tags, tag);

  if (matchedTag == null) {
    return (
      <span
        className={unknownTagRoot}
        style={tintColor ? { "--c-tint-color": tintColor } : undefined}
      >
        {tag}
      </span>
    );
  }

  return (
    <Link
      to={`/t/${matchedTag.segments[0]}/${matchedTag.segments[1]}`}
      className={root}
      style={tintColor ? { "--c-tint-color": tintColor } : undefined}
      title={tag}
    >
      <span className={groupName}>{matchedTag.groupDisplay}</span>
      <span className={tagName}>{matchedTag.display}</span>
    </Link>
  );
};

function findMatchingTag(
  tagDefs: TagDescriptions[],
  tag: string,
): TagDescriptions | null {
  return tagDefs.find((registeredTag) => registeredTag.ident === tag) ?? null;
}

const root = hstack({
  gap: 0,
  "--c-tag-color":
    "color-mix(in oklch, var(--c-tint-color, {colors.brand.primary}) 70%, black 30%)",
  fontFamily: "ja",
  fontSize: "0.9rem",
  letterSpacing: "-0.5%",
});

const unknownTagRoot = hstack({
  gap: 0,
  px: "0.3em",
  fontFamily: "metrics",
  fontSize: "0.9rem",
  letterSpacing: "-0.5%",
  "--c-tag-color":
    "color-mix(in oklch, var(--c-tint-color, {colors.brand.primary}) 70%, black 30%)",
  border: "2px dashed var(--c-tag-color)",
  color: "var(--c-tag-color)",
});

const groupName = flex({
  px: "0.2em",
  pb: "0.1em",
  border: "2px solid var(--c-tag-color)",
  backgroundColor: "var(--c-tag-color)",
  color: "white",
});

const tagName = flex({
  px: "0.2em",
  pb: "0.1em",
  border: "2px solid var(--c-tag-color)",
  color: "var(--c-tag-color)",
});
