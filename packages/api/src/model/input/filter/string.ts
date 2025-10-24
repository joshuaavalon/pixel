import { Type } from "typebox";

export const id = "stringFilter";

export const schema = Type.Object({
  contains: Type.Optional(Type.String()),
  endsWith: Type.Optional(Type.String()),
  equals: Type.Optional(Type.String()),
  in: Type.Optional(Type.Array(Type.String())),
  not: Type.Optional(Type.Ref(id)),
  notIn: Type.Optional(Type.Array(Type.String())),
  startsWith: Type.Optional(Type.String())
}, {
  additionalProperties: false,
  title: "String Filter"
});
