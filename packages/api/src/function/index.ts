import { getAbility } from "./get-ability.js";
import { getUser } from "./get-user.js";
import { userContextSymbol } from "./symbol.js";
import type { User } from "@pixel/plugin-database/prisma";
import type { FastifyInstance } from "fastify";
import type { Ability } from "#service/ability";

export function registerFunctions(app: FastifyInstance): void {
  app.decorateRequest(userContextSymbol, null);
  app.decorateRequest("getAbility", getAbility);
  app.decorateRequest("getUser", getUser);
}

declare module "fastify" {
  interface FastifyRequest {
    getAbility: OmitThisParameter<typeof getAbility>;
    getUser: OmitThisParameter<typeof getUser>;
    [userContextSymbol]: UserContext | null;
  }

  interface UserContext {
    ability: Ability;
    user: User | null;
  }
}
