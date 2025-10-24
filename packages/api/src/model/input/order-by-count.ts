import { Type } from "typebox";
import { id as sortOrderId } from "./sort-order.js";

export const id = "orderByCount";

export const schema = Type.Object(
  { _count: Type.Optional(Type.Ref(sortOrderId)) },
  {
    additionalProperties: false,
    title: "Order by Count"
  }
);

