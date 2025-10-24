import { inputSchemas } from "#model/input";
import { outputSchemas, successResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.tagCreateInput;
const responseSchema = successResponse(outputSchemas.tagWithTagCategory);

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    ability: { can: [["create", "Tag"]] },
    schema: {
      body: bodySchema,
      description: "Create tag.",
      response: { 200: responseSchema },
      summary: "Create Tag",
      tags: ["Tag"]
    }
  }, async function (req, res) {
    const data = await this.db.tag.create({
      data: req.body,
      include: { category: true }
    });
    return res.send({ data, success: true });
  });
}
