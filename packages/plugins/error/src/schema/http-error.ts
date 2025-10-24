import statuses from "statuses";
import toIdentifier from "toidentifier";
import { Type } from "typebox";
import type { Static, TSchema } from "typebox";

export const httpErrorSchema = Type.Object({
  code: Type.String(),
  data: Type.Object({ message: Type.String() }),
  success: Type.Literal(false)
}, { additionalProperties: false });

export type HttpError = Static<typeof httpErrorSchema>;


export function createHttpErrorSchema(status: number): TSchema | null {
  if (status < 400) {
    return null;
  }
  const message = statuses.message[status];
  if (!message) {
    return null;
  }
  return Type.Object({
    code: Type.Literal(toIdentifier(message)),
    data: Type.Object({ message: Type.String({ examples: [message] }) }),
    success: Type.Literal(false)
  }, {
    additionalProperties: false,
    description: message,
    title: message
  });
}
