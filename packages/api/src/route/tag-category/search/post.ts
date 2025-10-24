import { Type } from "typebox";
import { inputSchemas, listQueryParam } from "#model/input";
import { listMetadataSchema, outputSchemas, successResponse } from "#model/output";
import { calListMetadata, mapListQueryParam } from "#util";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.tagCategoryWhere;
const querySchema = listQueryParam(Type.Array(inputSchemas.tagCategoryOrderBy));
const responseSchema = successResponse(Type.Array(outputSchemas.tagCategory), listMetadataSchema);

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    ability: { can: [["read", "TagCategory"]] },
    schema: {
      body: bodySchema,
      description: "Search tag category.",
      querystring: querySchema,
      response: { 200: responseSchema },
      summary: "Search Tag Category",
      tags: ["Tag Category"]
    }
  }, async function (req, res) {
    const query = mapListQueryParam(req.query);
    const data = await this.db.tagCategory.findMany({ ...query });
    const count = await this.db.tagCategory.count();
    const meta = calListMetadata({ ...req.query, count });
    return res.send({ data, meta, success: true });
  });
}
