# vivliostyle-mathjax-type3-fonts

Reproduction for MathJax fonts being embedded as Type 3 fonts in a Vivliostyle PDF.

## Environment

- @vivliostyle/cli 11.6.1 (@vivliostyle/viewer 2.47.2)
- MathJax 2.7.9, CommonHTML output
- Node.js 26

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/vivliostyle-mathjax-type3-fonts
pnpm install
pnpm repro
```

MathJax is loaded from cdnjs, so the build requires network access. `pnpm repro` exits with 1 when the generated PDF contains Type 3 fonts. The PDF is available at `dist/output.pdf`; `pdffonts dist/output.pdf` can also show its font types.

## Expected behavior

The PDF embeds the MathJax fonts without using Type 3 fonts.

## Actual behavior

The PDF embeds the MathJax fonts used by the equation as Type 3 fonts. This happens without CMYK conversion or PDF post-processing.
