import type { CanParameters } from "#service/ability";

declare module "fastify" {
  interface RouteOptions extends CustomRouteOptions {
  }

  interface RouteShorthandOptions extends CustomRouteOptions {
  }

  interface FastifyContextConfig extends CustomRouteOptions {

  }

  interface CustomRouteOptions {
    ability?: {
      can?: CanParameters[];
    };
  }
}

declare module "@fastify/secure-session" {
  interface SessionData {
    userToken: string;
  }
}
