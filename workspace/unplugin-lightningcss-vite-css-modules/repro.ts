import { build, createServer } from "vite";

let failed = false;

try {
  await build({ logLevel: "silent", build: { write: false } });
  console.log("vite build: ok");
} catch (error) {
  failed = true;
  console.log(`vite build: failed\n${firstLines(error)}`);
}

const server = await createServer({
  logLevel: "silent",
  server: { middlewareMode: true, ws: false },
});
try {
  await server.transformRequest("/src/index.ts");
  await server.transformRequest(`${server.config.root}/src/button.module.css?css_module`);
  console.log("vite dev (transformRequest): ok");
} catch (error) {
  failed = true;
  console.log(`vite dev (transformRequest): failed\n${firstLines(error)}`);
} finally {
  await server.close();
}

process.exitCode = failed ? 1 : 0;

function firstLines(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return message
    .replaceAll(process.cwd(), ".")
    .split("\n")
    .slice(0, 4)
    .map((line) => `  ${line}`)
    .join("\n");
}
