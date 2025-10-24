import { Prisma } from "@prisma/client";
import type { ErrorFormatter } from "@pixel/plugin-error";

export const errorFormatter: ErrorFormatter = async function (err) {
  if (!(err instanceof Prisma.PrismaClientKnownRequestError)) {
    return null;
  }
  switch (err.code) {
    case "P2002": {
      if (err.meta && Array.isArray(err.meta.target)) {
        return {
          code: "InvalidValue",
          data: {
            fieldErrors: err.meta.target.map(field => ({
              message: "Not unique",
              path: `/${field}`
            })),
            message: "Value(s) does not match JSON schema."
          },
          status: 422,
          success: false
        };
      }
      return {
        code: "InvalidValue",
        data: { message: "Value(s) does not match JSON schema." },
        status: 422,
        success: false
      };
    }
    case "P2025":
      return {
        code: "InvalidValue",
        data: { message: "Reference id(s) not found" },
        status: 422,
        success: false
      };
    default:
      return null;
  }
};
