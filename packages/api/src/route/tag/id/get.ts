import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.tagWithTagCategory);

export function registerGetRoute(app: FastifyInstance, path: string): void {
  app.get(path, {
    ability: { can: [["read", "Tag"]] },
    schema: {
      description: "Read tag by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Read Tag",
      tags: ["Tag"]
    }
  }, async function (req, res) {
    const { params } = req;
    const data = await this.db.tag.findUnique({
      include: { category: true },
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
