import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.tagWithTagCategory);

export function registerDeleteRoute(app: FastifyInstance, path: string): void {
  app.delete(path, {
    ability: { can: [["delete", "Tag"]] },
    schema: {
      description: "Delete tag by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Delete Tag",
      tags: ["Tag"]
    }
  }, async function (req, res) {
    const { params } = req;
    const data = await this.db.tag.delete({
      include: { category: true },
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
