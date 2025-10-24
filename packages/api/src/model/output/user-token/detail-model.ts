import { Type } from "typebox";
import { dateTimeSchema, idSchema } from "#model/base";
import { id as userId } from "../user/model.js";

export const id = "userTokenDetail";

export const schema = Type.Object({
  description: Type.String(),
  expiredAt: dateTimeSchema,
  id: idSchema,
  user: Type.Ref(userId)
}, { title: "User Token Detail" });
