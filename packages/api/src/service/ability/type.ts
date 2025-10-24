import type { PureAbility } from "@casl/ability";
import type { hkt } from "@casl/ability";
import type { Subjects } from "@casl/prisma";
import type { ExtractModelName, Model } from "@casl/prisma/runtime";
import type { Prisma, PrismaClient } from "@pixel/plugin-database/prisma";
import type { DefaultSelection } from "@prisma/client/runtime/library.js";

export type ModelName = Prisma.ModelName;
type ModelWhereInput = {
  [K in Prisma.ModelName]: Uncapitalize<K> extends keyof PrismaClient
    ? Extract<Parameters<PrismaClient[Uncapitalize<K>]["findFirst"]>[0], { where?: any }>["where"]
    : never
};

type WhereInput<TModelName extends Prisma.ModelName> = Extract<ModelWhereInput[TModelName], Record<any, any>>;

interface PrismaQueryTypeFactory extends hkt.GenericFactory {
  produce: WhereInput<ExtractModelName<this[0], ModelName>>;
}

type RecordModel = Model<Record<string, any>, string>;

export type PrismaQuery<T extends RecordModel = RecordModel> = hkt.Container<PrismaQueryTypeFactory> & WhereInput<ExtractModelName<T, ModelName>>;

export type AbilityAction = "create" | "delete" | "read" | "update";

type PrismaModel<T extends Prisma.ModelName> = DefaultSelection<Prisma.TypeMap["model"][T]["payload"]>;

export type AbilitySubject = Subjects<{
  [key in Prisma.ModelName]: PrismaModel<key>
}>;

export type Ability = PureAbility<[AbilityAction, AbilitySubject], PrismaQuery>;

export type CanParameters = Parameters<Ability["can"]>;
