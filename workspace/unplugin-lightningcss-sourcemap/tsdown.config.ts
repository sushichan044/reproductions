import { defineConfig } from "tsdown";
import LightningCSS from "unplugin-lightningcss/rolldown";

export default defineConfig({
  entry: ["src/index.ts"],
  dts: false,
  sourcemap: true,
  plugins: [LightningCSS({ options: { sourceMap: true } })],
});
