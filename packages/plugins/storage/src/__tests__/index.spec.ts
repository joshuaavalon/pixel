import { describe } from "node:test";
import testLocalStorage from "../storage/local/__tests__/index.js";
import testS3Storage from "../storage/s3/__tests__/index.js";

describe("@pixel/storage", function () {
  testLocalStorage();
  testS3Storage();
});
