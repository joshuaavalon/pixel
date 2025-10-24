import { Type } from "typebox";
import { emailSchema, loginNameSchema } from "#model/base";

export const id = "userCreateInput";

export const schema = Type.Object({
  displayName: Type.String({
    maxLength: 32,
    minLength: 3,
    title: "Display Name"
  }),
  email: emailSchema,
  loginName: loginNameSchema,
  password: Type.String({
    maxLength: 128,
    minLength: 12,
    title: "Password"
  })
}, {
  additionalProperties: false,
  title: "User Create Input"
});
