import path from "node:path";
import { defineConfig } from "tsdown";
import LightningCSS from "unplugin-lightningcss/rolldown";

export default defineConfig({
  dts: false,
  alias: { "@": path.resolve(import.meta.dirname, "src/styles") },
  plugins: process.env.WITHOUT_PLUGIN ? [] : [LightningCSS()],
});
