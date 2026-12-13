import { readFile } from "node:fs/promises";
import * as mupdf from "mupdf";

const document = mupdf.Document.openDocument(await readFile("dist/output.pdf"), "application/pdf");
try {
  const page = document.loadPage(0);
  if (!(page instanceof mupdf.PDFPage)) throw new Error("Expected a PDF page");
  const resources = page.getObject().getInheritable("Resources");
  const type3Fonts: string[] = [];
  resources.get("Font").forEach((font) => {
    const value = font.resolve();
    if (value.get("Subtype").asName() !== "Type3") return;
    const descriptor = value.get("FontDescriptor");
    type3Fonts.push(
      value.get("BaseFont").asName() ||
        descriptor.resolve().get("FontName").asName() ||
        "(unknown)",
    );
  });
  console.log("Type 3 fonts:", type3Fonts);
  if (type3Fonts.length === 0) {
    console.log("OK: no Type 3 fonts");
  } else {
    console.log("NG: MathJax fonts are embedded as Type 3");
    process.exitCode = 1;
  }
} finally {
  document.destroy();
}
