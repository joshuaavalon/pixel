import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.tagCategoryWithTags);

export function registerGetRoute(app: FastifyInstance, path: string): void {
  app.get(path, {
    ability: { can: [["read", "TagCategory"]] },
    schema: {
      description: "Read tag category by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Read Tag Category",
      tags: ["Tag Category"]
    }
  }, async function (req, res) {
    const { params } = req;
    const data = await this.db.tagCategory.findUnique({
      include: { tags: true },
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
