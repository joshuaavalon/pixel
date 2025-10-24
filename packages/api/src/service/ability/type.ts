import type { PureAbility } from "@casl/ability";
import type { PrismaQuery, Subjects } from "@casl/prisma";
import type { Prisma } from "@prisma/client";
import type { DefaultSelection } from "@prisma/client/runtime/library.js";

export type AbilityAction = "create" | "delete" | "read" | "update";

type PrismaModel<T extends Prisma.ModelName> = DefaultSelection<Prisma.TypeMap["model"][T]["payload"]>;

export type AbilitySubject = Subjects<{
  [key in Prisma.ModelName]: PrismaModel<key>
}>;

export type Ability = PureAbility<[AbilityAction, AbilitySubject], PrismaQuery>;

export type CanParameters = Parameters<Ability["can"]>;
