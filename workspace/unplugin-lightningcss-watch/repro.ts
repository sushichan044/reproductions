import { spawn } from "node:child_process";
import { readFile, rm, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

const cssModule = "src/button.module.css";
const original = ".button {\n  color: red;\n}\n";
const edited = ".button {\n  color: blue;\n}\n";

await writeFile(cssModule, original);
await rm("dist", { recursive: true, force: true });

const watcher = spawn("tsdown", ["--watch"], { detached: true, stdio: ["ignore", "pipe", "pipe"] });
let log = "";
watcher.stdout.on("data", (chunk) => (log += chunk));
watcher.stderr.on("data", (chunk) => (log += chunk));

try {
  await waitFor(async () => (await readOutput()).includes("red"), "the first build");
  console.log("first build: dist/style.css has `color: red`");

  await writeFile(cssModule, edited);
  console.log(`edited ${cssModule}: red -> blue`);

  const rebuilt = await waitFor(
    async () => (await readOutput()).includes("#00f"),
    "a rebuild",
    8000,
  ).then(
    () => true,
    () => false,
  );
  console.log(
    rebuilt
      ? "rebuilt: dist/style.css has the new color"
      : "not rebuilt within 8s: dist/style.css still has `color: red`",
  );
  console.log(
    `"changed, rebuilding" lines in the watch log: ${log.split("\n").filter((line) => line.includes("rebuilding")).length}`,
  );
  process.exitCode = rebuilt ? 0 : 1;
} finally {
  process.kill(-watcher.pid!);
  await writeFile(cssModule, original);
}

async function readOutput() {
  return readFile("dist/style.css", "utf8").catch(() => "");
}

async function waitFor(check: () => Promise<boolean>, what: string, timeout = 30000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await check()) return;
    await sleep(200);
  }
  throw new Error(`timed out waiting for ${what}`);
}
