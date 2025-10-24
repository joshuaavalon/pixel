import { inputSchemas } from "#model/input";
import { outputSchemas, successResponse } from "#model/output";
import { userRole } from "#service/ability";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.userCreateInput;
const responseSchema = successResponse(outputSchemas.userDetail);

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    schema: {
      body: bodySchema,
      description: "Create user.",
      response: { 200: responseSchema },
      summary: "Create User",
      tags: ["User"]
    }
  }, async function (req, res) {
    const { password, ...other } = req.body;
    const passwordHash = await this.password.hash(password);
    const data = await this.db.user.create({ data: { ...other, passwordHash, role: userRole } });
    return res.send({ data, success: true });
  });
}
