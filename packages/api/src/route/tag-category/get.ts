import { Type } from "typebox";
import { inputSchemas, listQueryParam } from "#model/input";
import { listMetadataSchema, outputSchemas, successResponse } from "#model/output";
import { calListMetadata, mapListQueryParam } from "#util";
import type { FastifyInstance } from "fastify";

const querySchema = listQueryParam(Type.Array(inputSchemas.tagCategoryOrderBy));
const responseSchema = successResponse(Type.Array(outputSchemas.tagCategory), listMetadataSchema);

export function registerGetRoute(app: FastifyInstance, path: string): void {
  app.get(path, {
    ability: { can: [["read", "TagCategory"]] },
    schema: {
      description: "List tag categories.",
      querystring: querySchema,
      response: { 200: responseSchema },
      summary: "List Tag Categories",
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
