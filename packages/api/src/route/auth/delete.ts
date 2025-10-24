import { Type } from "typebox";
import { inputSchemas } from "#model/input";
import { successResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.authenticationBasicInput;
const responseSchema = successResponse(Type.Object({}));

export function registerDeleteRoute(app: FastifyInstance, path: string): void {
  app.delete(path, {
    schema: {
      body: bodySchema,
      description: "Logout",
      response: { 200: responseSchema },
      summary: "Logout",
      tags: ["Authentication"]
    }
  }, async function (req, res) {
    await this.auth.logout(req);
    return res.send({ data: {}, success: true });
  });
}
