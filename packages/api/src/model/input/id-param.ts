import { Type } from "typebox";
import { idSchema } from "#model/base";

export const id = "idParam";

export const schema = Type.Object({ id: idSchema }, {
  additionalProperties: false,
  title: "Id Parameter"
});
