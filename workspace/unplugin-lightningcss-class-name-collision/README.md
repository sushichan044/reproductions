# unplugin-lightningcss-class-name-collision

Reproduction for: **Class names that differ only in symbols produce duplicate identifiers**

## Environment

- unplugin-lightningcss 0.5.0
- tsdown 0.23.8 (rolldown 1.3.4)
- @tsdown/css 0.23.8
- Node.js 26

## Bug

A CSS Module containing both `.card-title` and `.card_title` fails to build.

The generated JavaScript declares one `const` per class.
The variable name is made by replacing non-identifier characters with `_` and appending a counter that never increases (`const i = 0` in the source), so both classes become `_card_title0`.

```css
.card-title {
  font-weight: bold;
}
.card_title {
  font-weight: normal;
}
```

## Expected behavior

The build succeeds, and `styles["card-title"]` and `styles["card_title"]` are different class names.

## Actual behavior

```
[PARSE_ERROR] Identifier `_card_title0` has already been declared
   ╭─[ src/card.module.css?css_module:5:7 ]
 5 │ const _card_title0 = classes["card-title"]
 8 │ const _card_title0 = classes["card_title"]
```

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/unplugin-lightningcss-class-name-collision
pnpm install
pnpm build
```
