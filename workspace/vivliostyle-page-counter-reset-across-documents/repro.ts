import { readFile } from "node:fs/promises";
import * as mupdf from "mupdf";

const doc = mupdf.Document.openDocument(await readFile("dist/book.pdf"), "application/pdf");
const pages = Array.from({ length: doc.countPages() }, (_, i) =>
  doc.loadPage(i).toStructuredText(undefined).asText(),
);

const pageNumbers = pages.map((text) => Number(text.match(/Page (\d+)/)?.[1]));
const tocReference = Number(pages[0]?.match(/\(page (\d+)\)/)?.[1]);

console.log("page numbers:", pageNumbers);
console.log("target-counter() to the chapter:", tocReference);

const expected = [3, 4, 5];
const ok = JSON.stringify(pageNumbers) === JSON.stringify(expected) && tocReference === expected[1];
console.log(
  ok
    ? "OK: numbering continues from the reset"
    : `NG: expected ${JSON.stringify(expected)} and a reference to page ${expected[1]}`,
);
process.exitCode = ok ? 0 : 1;
