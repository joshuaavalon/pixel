import { Type } from "typebox";
import type { TLiteral, TNull, TObject, TSchema, TUnion } from "typebox";


type ResponseSchema<T extends TSchema> = TObject<{ data: TUnion<[T, TNull]>; success: TLiteral<true> }>;
type ResponseWithMetaSchema<T extends TSchema, U extends TSchema> = TObject<{ data: TUnion<[T, TNull]>; meta: U; success: TLiteral<true> }>;

export function successNullableResponse<T extends TSchema>(dataSchema: T): ResponseSchema<T>;
export function successNullableResponse<T extends TSchema, U extends TSchema>(dataSchema: T, metadataSchema: U): ResponseWithMetaSchema<T, U>;
export function successNullableResponse<T extends TSchema, U extends TSchema>(dataSchema: T, metadataSchema?: U): ResponseSchema<T> | ResponseWithMetaSchema<T, U> {
  if (metadataSchema) {
    return Type.Object({
      data: Type.Union([dataSchema, Type.Null()]),
      meta: metadataSchema,
      success: Type.Literal(true)
    }, { additionalProperties: false });
  }
  return Type.Object({
    data: Type.Union([dataSchema, Type.Null()]),
    success: Type.Literal(true)
  }, { additionalProperties: false });
}
