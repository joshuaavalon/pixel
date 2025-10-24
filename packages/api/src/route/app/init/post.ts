import { inputSchemas } from "#model/input";
import { errorResponse, outputSchemas, successResponse } from "#model/output";
import { adminRole } from "#service/ability";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.userCreateInput;
const responseSchema = successResponse(outputSchemas.user);
const alreadyInitializedErrorSchema = errorResponse("AlreadyInitialized");

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    schema: {
      body: bodySchema,
      description: "Create admin user if there is no users.",
      response: {
        200: responseSchema,
        400: alreadyInitializedErrorSchema
      },
      summary: "Initialization",
      tags: ["Application"]
    }
  }, async function (req, res) {
    const { password, ...other } = req.body;
    const data = await this.db.$transaction(async db => {
      const userCount = await db.user.count();
      if (userCount !== 0) {
        return null;
      }
      const passwordHash = await this.password.hash(password);
      return db.user.create({ data: { ...other, passwordHash, role: adminRole } });
    });
    if (!data) {
      return res.status(400).send({
        code: "AlreadyInitialized",
        data: { message: "Pixel has already initialized. Cannot be initialized again." },
        success: false
      });
    }
    return res.send({ data, success: true });
  });
}
