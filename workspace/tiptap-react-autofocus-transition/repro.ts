import { chromium } from "playwright";
import { createServer } from "vite";

const server = await createServer({ server: { host: "127.0.0.1" } });
await server.listen();
const browser = await chromium.launch();

try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls!.local[0]!);

  const run = async (button: string) => {
    await page.getByRole("button", { name: button }).click();
    const result = page.locator("pre", { hasText: "Done" });
    await result.waitFor({ timeout: 120_000 });
    console.log(`## ${button}\n${await result.textContent()}\n`);
    return Number(await result.getAttribute("data-lost"));
  };

  await run("Without a transition");
  const lost = await run("In a transition");

  if (lost === 0) {
    console.log("OK: the editor always got focus");
  } else {
    console.log("NG: autofocus was lost in a transition");
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  await server.close();
}
