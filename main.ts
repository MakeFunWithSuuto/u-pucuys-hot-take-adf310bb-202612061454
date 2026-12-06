import { mkdirSync, writeFileSync } from "node:fs";

const take =
  "AI agents don't fix failing tests, they rewrite them until they pass, and most teams merge that without reading the test diff.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", take, "utf8");
