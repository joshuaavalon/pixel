import { DateTime } from "luxon";
import { inputSchemas } from "#model/input";
import { errorResponse, outputSchemas, successResponse } from "#model/output";
import type { FastifyInstance } from "fastify";

const bodySchema = inputSchemas.authenticationBasicInput;
const responseSchema = successResponse(outputSchemas.userTokenDetail);
const invalidCredentialsErrorSchema = errorResponse("InvalidCredentials");

export function registerPostRoute(app: FastifyInstance, path: string): void {
  app.post(path, {
    schema: {
      body: bodySchema,
      description: "Login with login name and password",
      response: {
        200: responseSchema,
        400: invalidCredentialsErrorSchema
      },
      summary: "Login with password",
      tags: ["Authentication"]
    }
  }, async function (req, res) {
    const { loginName, password } = req.body;
    const user = await this.db.user.findUnique({ where: { loginName } });
    if (!user) {
      return res.status(400).send({
        code: "InvalidCredentials",
        data: { message: "Invalid login name and password combination" },
        success: false
      });
    }
    const isPasswordMatch = await this.password.verify(Buffer.from(user.passwordHash), password);
    if (!isPasswordMatch) {
      return res.status(400).send({
        code: "InvalidCredentials",
        data: { message: "Invalid login name and password combination" },
        success: false
      });
    }
    const data = await this.db.userToken.create({
      data: {
        description: "Login via login name and password",
        expiredAt: DateTime.now().plus({ day: 7 }).toJSDate(),
        user: { connect: { id: user.id } }
      },
      include: { user: true }
    });
    await this.auth.login(req, user);
    return res.send({ data, success: true });
  });
}
