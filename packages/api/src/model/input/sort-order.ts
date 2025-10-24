import { Type } from "typebox";

export const id = "sortOrder";

export const schema = Type.Enum(["asc", "desc"], {
  additionalProperties: false,
  title: "Sort Order"
});
