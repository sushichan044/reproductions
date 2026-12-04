# unplugin-lightningcss-vite-css-modules

Reproduction for: **CSS Modules fail to build on Vite**

## Environment

- unplugin-lightningcss 0.5.0
- vite 8.4.1 (also reproduces on vite 7.3.8)
- Node.js 26

## Bug

`import styles from "./button.module.css"` fails on both `vite build` and the dev server.

The plugin resolves `./button.module.css` to `/abs/path/button.module.css?css_module` and returns JavaScript (`import "...module_built.css"; export default {...}`) from `load`.
Vite's `vite:css` plugin still treats that id as CSS, because the path matches the CSS request pattern, and passes the JavaScript to PostCSS.

## Expected behavior

The build succeeds and `styles.button` is the hashed class name.

## Actual behavior

```
vite build: failed
  [plugin vite:css] ./src/button.module.css?css_module:1:0
  CssSyntaxError: [postcss] ./src/button.module.css?css_module:1:1: Unknown word import
vite dev (transformRequest): failed
  [postcss] ./src/button.module.css?css_module:1:1: Unknown word import
```

`repro.ts` runs `vite build` and `transformRequest` on the dev server, and exits with 1 when either fails.

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/unplugin-lightningcss-vite-css-modules
pnpm install
pnpm repro   # or: pnpm build
```
