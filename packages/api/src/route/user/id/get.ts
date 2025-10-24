import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.userDetail);

export function registerGetRoute(app: FastifyInstance, path: string): void {
  app.get(path, {
    ability: { can: [["read", "User"]] },
    schema: {
      description: "Read user by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Read User",
      tags: ["User"]
    }
  }, async function (req, res) {
    const { params } = req;
    const data = await this.db.user.findUnique({ where: { id: params.id } });
    return res.send({ data, success: true });
  });
}
