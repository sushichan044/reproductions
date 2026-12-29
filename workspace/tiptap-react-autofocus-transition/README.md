# tiptap-react-autofocus-transition

Reproduction for: **`autofocus` is sometimes lost when `useEditor` first renders inside `startTransition`**

## Environment

- @tiptap/\* 3.35.3
- React 19.3.1
- Chromium 159, headless, on Linux

## Bug

An editor with `autofocus: "start"` is opened with `startTransition(() => setOpen(true))`.
Sometimes the editor appears without focus.
With a plain `setOpen(true)` it always gets focus.

`repro.ts` opens the editor 100 times each way in headless Chromium and counts how often focus is lost.
`Slow` in `src/main.tsx` only makes React yield before it commits. Any component that takes a few milliseconds to render does the same.

## Expected behavior

The editor has focus every time: `Focus lost: 0/100` both ways.

## Actual behavior

```
## Without a transition
Focus lost: 0/100
Done

## In a transition
Focus lost: 24/100
7.0ms autofocus timer (in document: false)
7.3ms focus frame (in document: false)
12.2ms React commit
Done

NG: autofocus was lost in a transition
```

The lines with times are the log of the last failure. The exact count depends on the machine.
`repro.ts` exits with 1.

## Cause

1. `useEditor` creates the editor while React renders. The editor is mounted into a detached `div`, and `Editor.mount()` starts the `autofocus` timer there.
2. `EditorContent` moves the editor into the document later, in `componentDidMount`.
3. In a transition React can yield between 1 and 2. If the timer and the animation frame in `commands.focus()` run in that gap, `view.focus()` is called on a detached element. It does nothing and is not retried.

When the gap is longer, `useEditor` destroys the editor and creates a new one after the commit, so focus works again. That is why it fails only sometimes.

## Steps to reproduce

```bash
git clone https://github.com/sushichan044/reproductions.git
cd reproductions/workspace/tiptap-react-autofocus-transition
pnpm install
pnpm exec playwright install chromium # one-time browser download
pnpm repro # takes about 40 seconds
```

To try it by hand, run `pnpm dev`, open the page, and click **In a transition**. Keep the tab in the foreground while it runs.
