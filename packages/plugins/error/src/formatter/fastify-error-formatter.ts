import { errorCodes } from "fastify";
import type { FastifyError } from "fastify";
import type { ErrorFormatter } from "./error-formatter.js";

function isFastifyError(err: Error): err is FastifyError {
  for (const e of Object.values(errorCodes)) {
    if (err instanceof e) {
      return true;
    }
  }
  return false;
}

export const fastifyErrorFormatter: ErrorFormatter = async function (err) {
  if (!isFastifyError(err)) {
    return null;
  }
  switch (err.code) {
    case "FST_ERR_CTP_EMPTY_JSON_BODY":
      return {
        code: "EmptyJsonBody",
        data: { message: "Body cannot be empty when content-type is set to application/json." },
        status: 415,
        success: false
      };
    case "FST_ERR_CTP_INVALID_MEDIA_TYPE":
      return {
        code: "InvalidMediaType",
        data: { message: "The received media type is not supported." },
        status: 415,
        success: false
      };
    default:
      return null;
  }
};
