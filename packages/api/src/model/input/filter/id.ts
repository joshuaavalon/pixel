import { Type } from "typebox";

export const id = "idFilter";

export const schema = Type.Object({
  equals: Type.Optional(Type.String()),
  in: Type.Optional(Type.Array(Type.String())),
  not: Type.Optional(Type.Ref(id)),
  notIn: Type.Optional(Type.Array(Type.String()))
}, {
  additionalProperties: false,
  title: "Id Filter"
});
