import { Document } from "@tiptap/extension-document";
import { Paragraph } from "@tiptap/extension-paragraph";
import { Text } from "@tiptap/extension-text";
import { EditorContent, useEditor } from "@tiptap/react";
import { startTransition, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";

const RUNS = 100;
const extensions = [Document, Paragraph, Text];

let log: string[] = [];
let startedAt = 0;
const record = (message: string) => {
  log.push(`${(performance.now() - startedAt).toFixed(1)}ms ${message}`);
};

function Editor() {
  const editor = useEditor({
    extensions,
    content: "",
    autofocus: "start",
    // Emitted right after `commands.focus()`, in the same timer
    onCreate: ({ editor }) => {
      record(`autofocus timer (in document: ${editor.view.dom.isConnected})`);
      requestAnimationFrame(() => {
        if (!editor.isDestroyed)
          record(`focus frame (in document: ${editor.view.dom.isConnected})`);
      });
    },
    onDestroy: () => record("editor destroyed"),
  });
  useLayoutEffect(() => record("React commit"), []);
  return <EditorContent editor={editor} />;
}

// Any component that takes a few milliseconds, so that React yields before it commits
function Slow() {
  const until = performance.now() + 4.5;
  while (performance.now() < until);
  return null;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function App() {
  const [open, setOpen] = useState(false);
  const [lostCount, setLostCount] = useState(0);
  const [result, setResult] = useState("");

  const run = async (openEditor: () => void) => {
    setResult("");
    let lost = 0;
    let lostLog: string[] = [];
    for (let count = 1; count <= RUNS; count++) {
      setOpen(false);
      await wait(30);
      log = [];
      startedAt = performance.now();
      openEditor();
      await wait(150);
      if (!document.activeElement?.classList.contains("ProseMirror")) {
        lost++;
        lostLog = [...log];
      }
      setLostCount(lost);
      setResult([`Focus lost: ${lost}/${count}`, ...lostLog].join("\n"));
    }
    setResult((text) => `${text}\nDone`);
  };

  return (
    <>
      <p>Open the editor {RUNS} times:</p>
      <button onClick={() => run(() => startTransition(() => setOpen(true)))}>
        In a transition
      </button>
      <button onClick={() => run(() => setOpen(true))}>Without a transition</button>
      {open && (
        <>
          <Editor />
          <Slow />
          <Slow />
        </>
      )}
      <pre data-lost={lostCount}>{result}</pre>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
