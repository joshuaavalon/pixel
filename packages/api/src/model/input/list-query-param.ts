import { Type } from "typebox";
import type { TNumber, TObject, TOptional, TSchema } from "typebox";

export const listQueryParamSchemaDefaultPage = 1;
export const listQueryParamSchemaDefaultSize = 50;

export function listQueryParam(): TObject<{ page: TOptional<TNumber>; size: TOptional<TNumber> }>;
export function listQueryParam<T extends TSchema>(orderBySchema: T): TObject<{ orderBy: TOptional<T>; page: TOptional<TNumber>; size: TOptional<TNumber> }>;
export function listQueryParam<T extends TSchema>(orderBySchema?: T): TObject<{ orderBy: TOptional<T>; page: TOptional<TNumber>; size: TOptional<TNumber> }> | TObject<{ page: TOptional<TNumber>; size: TOptional<TNumber> }> {
  if (orderBySchema) {
    return Type.Object({
      orderBy: Type.Optional(orderBySchema),
      page: Type.Optional(Type.Number({ default: listQueryParamSchemaDefaultPage, minimum: 1 })),
      size: Type.Optional(Type.Number({ default: listQueryParamSchemaDefaultSize, maximum: 100, minimum: 1 }))
    }, {
      additionalProperties: false,
      title: "List Query Parameter"
    });
  }
  return Type.Object({
    page: Type.Optional(Type.Number({ default: listQueryParamSchemaDefaultPage, minimum: 1 })),
    size: Type.Optional(Type.Number({ default: listQueryParamSchemaDefaultSize, maximum: 100, minimum: 1 }))
  }, {
    additionalProperties: false,
    title: "List Query Parameter"
  });
}
