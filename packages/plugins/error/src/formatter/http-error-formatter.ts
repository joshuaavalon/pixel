import { HttpError } from "http-errors";
import statuses from "statuses";
import toIdentifier from "toidentifier";
import type { ErrorFormatter } from "./error-formatter.js";

export const httpErrorFormatter: ErrorFormatter = async function (err) {
  if (!(err instanceof HttpError) || err.status < 400) {
    return null;
  }
  const message = statuses.message[err.status];
  if (!message) {
    return null;
  }
  const code = toIdentifier(message);
  return {
    code,
    data: { message },
    status: err.status,
    success: false
  };
};
