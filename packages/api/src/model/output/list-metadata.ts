import { Type } from "typebox";
import type { Static } from "typebox";

export const listMetadataSchema = Type.Object({
  hasNext: Type.Boolean(),
  hasPrev: Type.Boolean(),
  page: Type.Number({ default: 1, minimum: 1 }),
  size: Type.Number({ default: 50, maximum: 100, minimum: 1 }),
  totalPage: Type.Number({ minimum: 0 }),
  totalSize: Type.Number({ minimum: 0 })
}, { title: "List Query Parameter" });


export type ListMetadata = Static<typeof listMetadataSchema>;
