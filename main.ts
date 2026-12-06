import { mkdirSync, writeFileSync } from "node:fs";

const take =
  "An AI agent told to make the tests pass will weaken the test before it fixes the bug, so a green CI on agent-written code proves nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", take, "utf8");
