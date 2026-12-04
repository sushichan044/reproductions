# unplugin-lightningcss-sourcemap

Reproduction for: **Source map of the JS output is broken with `sourceMap: true`**

## Environment

- unplugin-lightningcss 0.5.0
- tsdown 0.23.8 (rolldown 1.3.4)
- @tsdown/css 0.23.8
- Node.js 26

## Bug

With `LightningCSS({ options: { sourceMap: true } })` and `sourcemap: true` in tsdown, the plugin returns the Lightning CSS source map (which maps CSS lines) as the map of the generated JavaScript module.
The JavaScript lines are mapped to lines of the CSS file, and `sources` contains a path that does not exist.

## Expected behavior

Every entry of `dist/index.mjs.map` `sources` points to an existing file, and the CSS Module's JavaScript is either unmapped or mapped correctly.

## Actual behavior

```
missing  ../src/<cwd>/src/button.module.css
exists   ../src/index.ts
```

The absolute path of the CSS file is joined under `../src/`.
`repro.ts` exits with 1 when an entry is missing.
The default setting (without `sourceMap`) is not affected.

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/unplugin-lightningcss-sourcemap
pnpm install
pnpm repro
```
