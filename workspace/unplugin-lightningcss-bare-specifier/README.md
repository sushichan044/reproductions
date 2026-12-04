# unplugin-lightningcss-bare-specifier

Reproduction for: **Bare and aliased CSS Module imports resolve to a wrong path**

## Environment

- unplugin-lightningcss 0.5.0
- tsdown 0.23.8 (rolldown 1.3.4)
- @tsdown/css 0.23.8
- Node.js 26

## Bug

`resolveId` joins every CSS Module specifier to the importer's directory (`path.resolve(dirname(importer), id)`).
A specifier that is not relative, such as a package import or an alias, becomes a path under the importer's directory, and `load` fails with ENOENT.

`example-ui` is a local package linked through `link:./example-ui`.

## Expected behavior

`example-ui/button.module.css` resolves to `node_modules/example-ui/button.module.css`, and `@/badge.module.css` resolves through the alias to `src/styles/badge.module.css`, as they do without the plugin.

## Actual behavior

```
[plugin unplugin-lightningcss]
Error: ENOENT: no such file or directory, open '<root>/src/example-ui/button.module.css'

[plugin unplugin-lightningcss]
Error: ENOENT: no such file or directory, open '<root>/src/@/badge.module.css'
```

Both builds succeed when the plugin is removed (`*:without-plugin`).

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/unplugin-lightningcss-bare-specifier
pnpm install
pnpm build:package                 # import "example-ui/button.module.css"
pnpm build:alias                   # import "@/badge.module.css" with tsdown `alias`
pnpm build:package:without-plugin  # same imports, @tsdown/css only: succeeds
pnpm build:alias:without-plugin
```
