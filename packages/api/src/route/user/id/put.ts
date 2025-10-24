import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.userUpdateInput;
const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.userDetail);

export function registerPutRoute(app: FastifyInstance, path: string): void {
  app.put(path, {
    ability: { can: [["update", "User"]] },
    schema: {
      body: bodySchema,
      description: "Update user by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Update User",
      tags: ["User"]
    }
  }, async function (req, res) {
    const { body, params } = req;
    const data = await this.db.user.update({
      data: body,
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
