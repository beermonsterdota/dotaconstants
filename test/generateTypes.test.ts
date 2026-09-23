import assert from "node:assert/strict";
import test from "node:test";

import { inferType } from "../tasks/generateTypes.ts";

test("merges entries into one type, keys missing in some entries become optional", () => {
  const type = inferType([
    { name: "a", message: "hi" },
    { name: "b", image: "x.png", message: ["hi", "#hi"] },
  ]);

  assert.equal(
    type,
    "{\n  name: string\n  message: string | Array<string>\n  image?: string\n}",
  );
});

test("keeps null and empty arrays like TS json inference does", () => {
  assert.equal(inferType([null, 1]), "null | number");
  assert.equal(inferType([[], "x"]), "string | never[]");
});
