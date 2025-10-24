import { Type } from "typebox";
import type { TLiteral, TObject, TSchema, TString } from "typebox";

type ResponseSchema<T extends TSchema, U extends string> = TObject<{
  code: TLiteral<U>;
  data: T;
  success: TLiteral<false>;
}>;

export function errorResponse<U extends string>(code: U): ResponseSchema<TObject<{ message: TString }>, U>;
export function errorResponse<U extends string, T extends TSchema>(code: U, dataSchema: T): ResponseSchema<T, U>;
export function errorResponse<U extends string, T extends TSchema>(code: U, dataSchema?: T): ResponseSchema<T, U> {
  const data = dataSchema ?? Type.Object({ message: Type.String() });
  return Type.Object({
    code: Type.Literal(code),
    data,
    success: Type.Literal(false)
  }, { additionalProperties: false }) as any;
}
