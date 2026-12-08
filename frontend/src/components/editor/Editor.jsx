import { useState, useRef, useEffect } from "react";
import * as Y from "yjs";
import { EditorState } from "@codemirror/state";
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  highlightSpecialChars,
  drawSelection,
} from "@codemirror/view";
import { defaultKeymap, indentWithTab } from "@codemirror/commands";
import {
  bracketMatching,
  defaultHighlightStyle,
  indentOnInput,
  syntaxHighlighting,
} from "@codemirror/language";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { yCollab, yUndoManagerKeymap } from "y-codemirror.next";
import EditorToolbar from "./EditorToolbar";
import { useEditorActions } from "../../hooks/useEditorActions";
import { LANGUAGES } from "../../utils/languages";

const LANGUAGE_EXTENSIONS = {
  html: html(),
  css: css(),
  js: javascript(),
};

const lightEditorTheme = EditorView.theme(
  {
    "&": {
      color: "#23343a",
      backgroundColor: "#fbfcfa",
      fontSize: "14px",
    },
    ".cm-content": {
      caretColor: "#237c78",
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
      padding: "12px 0",
    },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#237c78" },
    "&.cm-focused .cm-cursor": { borderLeftColor: "#237c78" },
    ".cm-selectionBackground, ::selection": { backgroundColor: "#d6ebe6" },
    ".cm-gutters": {
      color: "#87969a",
      backgroundColor: "#f2f6f3",
      border: "none",
      borderRight: "1px solid #e2eae5",
    },
    ".cm-activeLineGutter": { backgroundColor: "#e8f0ec" },
    ".cm-activeLine": { backgroundColor: "#f2f7f4" },
    ".cm-line": { padding: "0 12px" },
  },
  { dark: false },
);

export default function Editor({ language, ytext, awareness }) {
  const [open, setOpen] = useState(true);
  const containerRef = useRef(null);

  const { label } = LANGUAGES[language];
  const { status, copy, download, format } = useEditorActions(ytext, language);

  // yCollab keeps the view and the CRDT in sync both ways, remote cursors too.
  useEffect(() => {
    if (!ytext || !awareness || !containerRef.current) return;

    // Scope undo/redo to this user's own edits, not remote ones
    const undoManager = new Y.UndoManager(ytext);

    const view = new EditorView({
      state: EditorState.create({
        doc: ytext.toString(),
        extensions: [
          lineNumbers(),
          highlightActiveLineGutter(),
          highlightSpecialChars(),
          drawSelection(),
          indentOnInput(),
          bracketMatching(),
          closeBrackets(),
          highlightActiveLine(),
          EditorView.lineWrapping,
          lightEditorTheme,
          syntaxHighlighting(defaultHighlightStyle),
          LANGUAGE_EXTENSIONS[language],
          keymap.of([
            ...closeBracketsKeymap,
            ...defaultKeymap,
            ...yUndoManagerKeymap,
            indentWithTab,
          ]),
          yCollab(ytext, awareness, { undoManager }),
        ],
      }),
      parent: containerRef.current,
    });

    return () => {
      undoManager.destroy();
      view.destroy();
    };
  }, [ytext, awareness, language]);

  return (
    <div
      className={`flex min-w-60 grow basis-0 flex-col bg-[#b9ccc6] p-2 ${open ? "" : "grow-0"}`}
    >
      <EditorToolbar
        label={label}
        open={open}
        onToggleOpen={() => setOpen((previous) => !previous)}
        status={status}
        onFormat={format}
        onCopy={copy}
        onDownload={download}
      />
      <div
        ref={containerRef}
        className="editor-container grow overflow-hidden rounded-br-lg rounded-bl-lg"
      />
    </div>
  );
}
