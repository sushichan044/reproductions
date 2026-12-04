import LightningCSS from "unplugin-lightningcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [LightningCSS()],
  build: {
    lib: { entry: "src/index.ts", formats: ["es"] },
  },
});
