import { Type } from "typebox";
import { id as sortOrderId } from "../sort-order.js";

export const id = "userOrderBy";

export const schema = Type.Object({
  createdAt: Type.Optional(Type.Ref(sortOrderId)),
  displayName: Type.Optional(Type.Ref(sortOrderId)),
  loginName: Type.Optional(Type.Ref(sortOrderId)),
  role: Type.Optional(Type.Ref(sortOrderId)),
  updatedAt: Type.Optional(Type.Ref(sortOrderId))
}, {
  additionalProperties: false,
  title: "User Order By"
});
