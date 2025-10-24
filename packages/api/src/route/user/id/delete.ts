import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.user);

export function registerDeleteRoute(app: FastifyInstance, path: string): void {
  app.delete(path, {
    ability: { can: [["delete", "User"]] },
    schema: {
      description: "Delete user by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Delete User",
      tags: ["User"]
    }
  }, async function (req, res) {
    const { params } = req;
    const data = await this.db.user.delete({ where: { id: params.id } });
    return res.send({ data, success: true });
  });
}
