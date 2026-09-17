import { pickupInHome, showInTab } from "~/features/tags/constants";

export type Tags = {
  tags: TagDescriptions[];
  tagGroups: TagGroupDescriptions[];
};

export type TagDescriptions = {
  display: string;
  groupDisplay?: string | null;
  ident: string;
  segments: [string, string];
  // FIXME: Allows serde_json::Value
  annotations: Record<string, unknown>;
};

export type TagGroupDescriptions = {
  display: string;
  name: string;
  // FIXME: Allows serde_json::Value
  annotations: Record<string, unknown>;
};

export function isShownInTab(tagGruop: TagGroupDescriptions): boolean {
  const annotation = tagGruop.annotations[showInTab];
  if (annotation === undefined) {
    return false;
  }

  if (typeof annotation !== "boolean") {
    return false;
  }

  return annotation;
}

export function isPickedUpInMain(tag: TagDescriptions): boolean {
  const annotation = tag.annotations[pickupInHome];
  if (annotation === undefined) {
    return false;
  }

  if (typeof annotation !== "boolean") {
    return false;
  }

  return annotation;
}
