import { Type } from "typebox";
import { emailSchema } from "#model/base";

export const id = "userUpdateInput";

export const schema = Type.Object({
  displayName: Type.String({
    maxLength: 32,
    minLength: 3,
    title: "Display Name"
  }),
  email: emailSchema,
  password: Type.String({
    maxLength: 128,
    minLength: 12,
    title: "Password"
  })
}, {
  additionalProperties: false,
  title: "User Update Input"
});
