import { describe } from "node:test";
import { createApp } from "#app";
import { readUserConfig } from "#config";
import routeTest from "./route/index.js";

describe("@pixel/api", async function () {
  const cfg = await readUserConfig();
  const app = await createApp(cfg);
  routeTest(app);
});
