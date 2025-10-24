import { Type } from "typebox";
import { inputSchemas, listQueryParam } from "#model/input";
import { listMetadataSchema, outputSchemas, successResponse } from "#model/output";
import { calListMetadata, mapListQueryParam } from "#util";
import type { FastifyInstance } from "fastify";

const querySchema = listQueryParam(Type.Array(inputSchemas.userOrderBy));
const responseSchema = successResponse(Type.Array(outputSchemas.user), listMetadataSchema);

export function registerGetRoute(app: FastifyInstance, path: string): void {
  app.get(path, {
    ability: { can: [["read", "User"]] },
    schema: {
      description: "List users.",
      querystring: querySchema,
      response: { 200: responseSchema },
      summary: "List Users",
      tags: ["User"]
    }
  }, async function (req, res) {
    const query = mapListQueryParam(req.query);
    const data = await this.db.user.findMany({ ...query });
    const count = await this.db.user.count();
    const meta = calListMetadata({ ...req.query, count });
    return res.send({ data, meta, success: true });
  });
}
