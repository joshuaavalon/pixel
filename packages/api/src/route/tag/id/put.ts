import { inputSchemas } from "#model/input";
import { outputSchemas, successNullableResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.tagUpdateInput;
const paramSchema = inputSchemas.idParam;
const responseSchema = successNullableResponse(outputSchemas.tagWithTagCategory);

export function registerPutRoute(app: FastifyInstance, path: string): void {
  app.put(path, {
    ability: { can: [["update", "Tag"]] },
    schema: {
      body: bodySchema,
      description: "Update tag by id.",
      params: paramSchema,
      response: { 200: responseSchema },
      summary: "Update Tag",
      tags: ["Tag"]
    }
  }, async function (req, res) {
    const { body, params } = req;
    const data = await this.db.tag.update({
      data: {
        category: body.categoryId ? { connect: { id: body.categoryId } } : undefined,
        name: body.name
      },
      include: { category: true },
      where: { id: params.id }
    });
    return res.send({ data, success: true });
  });
}
