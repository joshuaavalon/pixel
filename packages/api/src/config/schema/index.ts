import { Type } from "typebox";
import { database } from "./database.js";
import { logging } from "./logging.js";
import { network } from "./network.js";
import { session } from "./session.js";

export const configSchema = Type.Object({
  database,
  logging,
  network,
  session
});
