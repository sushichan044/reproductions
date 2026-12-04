# unplugin-lightningcss-composes

Reproduction for: **`composes` from another file is dropped**

## Environment

- unplugin-lightningcss 0.5.0
- tsdown 0.23.8 (rolldown 1.3.4)
- @tsdown/css 0.23.8
- Node.js 26

## Bug

```css
/* button.module.css */
.button {
  composes: base from "./base.module.css";
  color: red;
}
```

Lightning CSS reports the composed class in the `composes` field of each export, but the plugin uses only `name`.
The exported class string misses the composed class, and `base.module.css` is never added to the output CSS.

## Expected behavior

`styles.button` contains both the `button` and the `base` class names, and `dist/style.css` contains the `.base` rule.

## Actual behavior

```
styles.button: "R5ne9W_button"
dist/style.css:
.R5ne9W_button {
  color: red;
}

composed class name in styles.button: false
composed rule (.base) in dist/style.css: false
```

`repro.ts` exits with 1 when either is missing.

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/unplugin-lightningcss-composes
pnpm install
pnpm repro
```
