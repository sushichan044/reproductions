import { defineConfig } from "@vivliostyle/cli";

export default defineConfig({
  title: "page counter reset across documents",
  entryContext: "src",
  entry: ["title.html", "chapter.html"],
  output: "dist/book.pdf",
});
