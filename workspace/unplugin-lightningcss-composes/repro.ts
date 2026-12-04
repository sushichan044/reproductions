import { readFile } from "node:fs/promises";

const { styles } = await import("./dist/index.mjs");
const css = await readFile("dist/style.css", "utf8");

console.log("styles.button:", JSON.stringify(styles.button));
console.log("dist/style.css:\n" + css);

const hasComposedClass = styles.button.split(" ").some((name: string) => name.endsWith("_base"));
const hasComposedRule = css.includes("padding");

console.log(`composed class name in styles.button: ${hasComposedClass}`);
console.log(`composed rule (.base) in dist/style.css: ${hasComposedRule}`);

process.exitCode = hasComposedClass && hasComposedRule ? 0 : 1;
