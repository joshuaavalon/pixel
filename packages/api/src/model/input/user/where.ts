import { Type } from "typebox";
import * as filter from "../filter/index.js";

export const id = "userWhere";

export const schema = Type.Object({
  AND: Type.Optional(Type.Union([Type.Ref(id), Type.Array(Type.Ref(id))])),
  displayName: Type.Optional(Type.Ref(filter.string.id)),
  id: Type.Optional(Type.Ref(filter.id.id)),
  loginName: Type.Optional(Type.Ref(filter.string.id)),
  NOT: Type.Optional(Type.Union([Type.Ref(id), Type.Array(Type.Ref(id))])),
  OR: Type.Optional(Type.Union([Type.Ref(id), Type.Array(Type.Ref(id))]))
}, {
  additionalProperties: false,
  title: "User Where"
});

