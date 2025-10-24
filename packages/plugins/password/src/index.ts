import fp from "fastify-plugin";
import { PasswordService } from "./service.js";

export type PasswordPluginOptions = {};

export default fp<PasswordPluginOptions>(
  async app => {
    app.decorate("password", new PasswordService());
  },
  {
    dependencies: [],
    fastify: "5.x",
    name: "@pixel/plugin-password"
  }
);

declare module "fastify" {
  interface FastifyInstance {
    readonly password: PasswordService;
  }
}
