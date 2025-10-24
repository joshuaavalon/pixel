import fp from "fastify-plugin";
import { createFastifyStorage } from "#storage";
import type { CreateStorageOptions, FastifyStorage } from "#storage";

export type { CreateStorageOptions, FastifyStorage, Storage, StorageOptions } from "#storage";

export type StoragePluginOptions = {
  storage: CreateStorageOptions;
};

export const name = "@joshuaavalon/fastify-plugin-storage";

export default fp<StoragePluginOptions>(
  async (app, opts) => {
    const { storage } = opts;
    app.decorate("storage", createFastifyStorage(storage, app.log));
  },
  {
    decorators: {},
    dependencies: [],
    fastify: "5.x",
    name
  }
);

declare module "fastify" {
  interface FastifyInstance {
    readonly storage: FastifyStorage;
  }
}
