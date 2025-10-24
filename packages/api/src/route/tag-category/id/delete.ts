import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.tagCategoryWithTags);

export function registerDeleteRoute(app: FastifyInstance, path: string): void {
  app.delete(path, {
    ability: { can: [["delete", "TagCategory"]] },
    schema: {
      description: "Delete tag category by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Delete Tag Category",
      tags: ["Tag Category"]
    }
  }, async function (req, res) {
    const { params } = req;
    const data = await this.db.tagCategory.delete({
      include: { tags: true },
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
