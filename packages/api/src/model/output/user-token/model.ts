import { Type } from "typebox";
import { dateTimeSchema, idSchema } from "#model/base";

export const id = "userToken";

export const schema = Type.Object({
  description: Type.String(),
  expiredAt: dateTimeSchema,
  id: idSchema
}, { title: "User Token" });
