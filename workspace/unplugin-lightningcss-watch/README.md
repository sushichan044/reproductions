# unplugin-lightningcss-watch

Reproduction for: **`tsdown --watch` does not rebuild when a CSS Module changes**

## Environment

- unplugin-lightningcss 0.5.0
- tsdown 0.23.8 (rolldown 1.3.4)
- @tsdown/css 0.23.8
- Node.js 26

## Bug

The plugin reads `*.module.css` in its own `load` hook under the id `<path>?css_module`.
rolldown does not watch the file behind that id, and the plugin does not call `this.addWatchFile`, so editing the CSS Module does not trigger a rebuild.

`repro.ts` starts `tsdown --watch`, waits for the first build, changes `color: red` to `color: blue` in `src/button.module.css`, and waits 8 seconds for `dist/style.css` to change.
It restores the file and stops the watcher at the end.

## Expected behavior

The watcher rebuilds and `dist/style.css` contains the new color.

## Actual behavior

```
first build: dist/style.css has `color: red`
edited src/button.module.css: red -> blue
not rebuilt within 8s: dist/style.css still has `color: red`
"changed, rebuilding" lines in the watch log: 0
```

Calling `this.addWatchFile(id.replace(/\?css_module$/, ""))` at the start of `load`, before reading the file, fixes it.
Calling it after the transform is not enough: when the first build fails on a CSS syntax error, the file is never registered, and fixing the error does not trigger a rebuild.

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/unplugin-lightningcss-watch
pnpm install
pnpm repro
```
