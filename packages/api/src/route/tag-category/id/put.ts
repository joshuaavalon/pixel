import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.tagCategoryUpdateInput;
const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.tagCategoryWithTags);

export function registerPutRoute(app: FastifyInstance, path: string): void {
  app.put(path, {
    ability: { can: [["update", "TagCategory"]] },
    schema: {
      body: bodySchema,
      description: "Update tag category by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Update Tag Category",
      tags: ["Tag Category"]
    }
  }, async function (req, res) {
    const { body, params } = req;
    const data = await this.db.tagCategory.update({
      data: body,
      include: { tags: true },
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
