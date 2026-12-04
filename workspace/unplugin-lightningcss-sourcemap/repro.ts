import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

const mapFile = "dist/index.mjs.map";
const map = JSON.parse(await readFile(mapFile, "utf8"));

let missing = 0;
for (const source of map.sources as string[]) {
  const exists = existsSync(path.resolve(path.dirname(mapFile), source));
  if (!exists) missing++;
  console.log(
    `${exists ? "exists " : "missing"}  ${source.replaceAll(process.cwd().slice(1), "<cwd>")}`,
  );
}

process.exitCode = missing === 0 ? 0 : 1;
