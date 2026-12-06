import assert from "node:assert/strict";
import test from "node:test";

import television from "../dist/index.js";

test("greet returns a greeting", async () => {
  // assert.equal("TypeScript", "Hello, TypeScript!");
  console.log(await television());
});
