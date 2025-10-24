import { inputSchemas } from "#model/input";
import { outputSchemas, successResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.tagCategoryCreateInput;
const responseSchema = successResponse(outputSchemas.tagCategoryWithTags);

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    ability: { can: [["create", "TagCategory"]] },
    schema: {
      body: bodySchema,
      description: "Create tag category.",
      response: { 200: responseSchema },
      summary: "Create Tag Category",
      tags: ["Tag Category"]
    }
  }, async function (req, res) {
    const data = await this.db.tagCategory.create({
      data: req.body,
      include: { tags: true }
    });
    return res.send({ data, success: true });
  });
}
