import { Type } from "typebox";

export const prioritySchema = Type.Number({ maximum: 99999, minimum: 1 });
