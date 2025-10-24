import { Type } from "typebox";
import type { TObject, TOptionalAdd, TSchema } from "typebox";

export function relationFilter<T extends TSchema>(inputSchema: T): TObject<{ every: TOptionalAdd<T>; none: TOptionalAdd<T>; some: TOptionalAdd<T> }> {
  return Type.Object({
    every: Type.Optional(inputSchema),
    none: Type.Optional(inputSchema),
    some: Type.Optional(inputSchema)
  }, {
    additionalProperties: false,
    title: "Relation Filter Parameter"
  });
}
