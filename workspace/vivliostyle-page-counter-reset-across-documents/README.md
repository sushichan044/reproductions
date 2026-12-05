# vivliostyle-page-counter-reset-across-documents

Reproduction for: **A page counter reset on the last page of a document is not carried over to the next document**

## Environment

- @vivliostyle/cli 11.6.0 (@vivliostyle/viewer 2.47.0)
- Also reproduced with vivliostyle.js master (9fdb2a636, v2.47.1)
- Node.js 26

## Bug

The book has two documents. The first one is a single-page title document that starts the page numbering at 3:

```css
/* src/title.html */
@page :first {
  counter-reset: page 2;
}
```

The title page shows "Page 3", but the second document starts again from "Page 2", as if the reset had not happened.
`target-counter()` from the title page to the second document also gives 2.

The same happens with `counter-increment` and `counter-set` on the last page of a document.
When the reset is on a page other than the last page of the document, the numbering continues correctly.

## Expected behavior

The pages are numbered 3, 4, 5, and `target-counter()` to the chapter gives 4.

## Actual behavior

```
page numbers: [ 3, 2, 3 ]
target-counter() to the chapter: 2
NG: expected [3,4,5] and a reference to page 4
```

`repro.ts` exits with 1.

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/vivliostyle-page-counter-reset-across-documents
pnpm install
pnpm repro
```
