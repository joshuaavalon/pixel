import { Type } from "typebox";
import type { TLiteral, TObject, TSchema } from "typebox";

type ResponseSchema<T extends TSchema> = TObject<{ data: T; success: TLiteral<true> }>;
type ResponseWithMetaSchema<T extends TSchema, U extends TSchema> = TObject<{ data: T; meta: U; success: TLiteral<true> }>;

export function successResponse<T extends TSchema>(dataSchema: T): ResponseSchema<T>;
export function successResponse<T extends TSchema, U extends TSchema>(dataSchema: T, metadataSchema: U): ResponseWithMetaSchema<T, U>;
export function successResponse<T extends TSchema, U extends TSchema>(dataSchema: T, metadataSchema?: U): ResponseSchema<T> | ResponseWithMetaSchema<T, U> {
  if (metadataSchema) {
    return Type.Object({
      data: dataSchema,
      meta: metadataSchema,
      success: Type.Literal(true)
    }, { additionalProperties: false }) as any;
  }
  return Type.Object({
    data: dataSchema,
    success: Type.Literal(true)
  }, { additionalProperties: false }) as any;
}
