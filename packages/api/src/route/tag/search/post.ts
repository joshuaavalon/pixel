import { Type } from "typebox";
import { inputSchemas, listQueryParam } from "#model/input";
import { listMetadataSchema, outputSchemas, successResponse } from "#model/output";
import { calListMetadata, mapListQueryParam } from "#util";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.tagWhere;
const querySchema = listQueryParam(Type.Array(inputSchemas.tagOrderBy));
const responseSchema = successResponse(Type.Array(outputSchemas.tagWithTagCategory), listMetadataSchema);

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    ability: { can: [["read", "Tag"]] },
    schema: {
      body: bodySchema,
      description: "Search tag.",
      querystring: querySchema,
      response: { 200: responseSchema },
      summary: "Search Tag",
      tags: ["Tag"]
    }
  }, async function (req, res) {
    const query = mapListQueryParam(req.query);
    const data = await this.db.tag.findMany({
      include: { category: true },
      ...query
    });
    const count = await this.db.tag.count();
    const meta = calListMetadata({ ...req.query, count });
    return res.send({ data, meta, success: true });
  });
}
