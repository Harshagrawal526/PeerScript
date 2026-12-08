import { useCallback, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useScratchpad } from "../hooks/useScratchpad";
import { useLivePreview } from "../hooks/useLivePreview";
import { usePreviewConsole } from "../hooks/usePreviewConsole";
import { useDragResize } from "../hooks/useDragResize";
import Editor from "../components/editor/Editor";
import OutputPanel from "../components/preview/OutputPanel";
import Header from "../components/layout/Header";
import { api } from "../utils/api";

function ScratchpadPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const iframeRef = useRef(null);
  const containerRef = useRef(null);
  const [saving, setSaving] = useState(false);

  const { collab, storageStatus } = useScratchpad();
  const { logs, clearLogs } = usePreviewConsole(iframeRef);
  const { html, css, js, srcDoc } = useLivePreview(collab, clearLogs);
  const hasCode = Boolean(html.trim() || css.trim() || js.trim());

  const measureEditorHeight = useCallback((event) => {
    if (!containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    return ((event.clientY - rect.top) / rect.height) * 100;
  }, []);

  const { size: editorHeight, startResize } = useDragResize({
    initial: 56,
    min: 5,
    max: 95,
    measure: measureEditorHeight,
    bodyClass: "resizing",
  });

  const saveToRoom = async () => {
    if (!collab || saving) return;
    setSaving(true);
    try {
      const { data } = await api.post("/api/rooms", {
        code: {
          html: collab.ytexts.html.toString(),
          css: collab.ytexts.css.toString(),
          js: collab.ytexts.js.toString(),
        },
      });
      navigate(`/app?room=${data.room._id}`);
      // localStorage is intentionally left untouched
    } catch (error) {
      console.error("Save Scratchpad room error:", error);
      alert("Could not save the room. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const clearCode = () => {
    if (!collab || !hasCode) return;
    if (
      window.confirm(
        "Clear all Scratchpad code? This only affects your local copy.",
      )
    ) {
      collab.ydoc.transact(() => {
        Object.values(collab.ytexts).forEach((ytext) => {
          ytext.delete(0, ytext.length);
        });
      });
    }
  };

  return (
    <div className="flex h-screen flex-col bg-[#eaf2ef]">
      <Header />

      {/* Editor + preview */}
      <div
        ref={containerRef}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        <div
          className="flex flex-none overflow-x-auto overflow-y-hidden border-b border-[#c9dbd5] bg-[#e3efeb]"
          style={{ height: `${editorHeight}%` }}
        >
          <Editor
            language="html"
            ytext={collab?.ytexts.html}
            awareness={collab?.awareness}
          />
          <Editor
            language="css"
            ytext={collab?.ytexts.css}
            awareness={collab?.awareness}
          />
          <Editor
            language="js"
            ytext={collab?.ytexts.js}
            awareness={collab?.awareness}
          />
        </div>

        <div
          onMouseDown={startResize}
          className="resize-handle group relative h-2 flex-shrink-0 cursor-ns-resize bg-[#d5e5df] transition-colors hover:bg-[#c9dbd5]"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-1 w-16 rounded-full bg-[#237c78] transition-colors group-hover:bg-[#172a32]" />
          </div>
        </div>

        <OutputPanel
          srcDoc={srcDoc}
          iframeRef={iframeRef}
          logs={logs}
          onClearLogs={clearLogs}
          isEmpty={!html.trim() && !css.trim() && !js.trim()}
          toolbarActions={
            <div className="ml-auto flex flex-wrap items-center gap-2 px-2 py-1">
              <span
                role="status"
                aria-live="polite"
                className={`mr-1 hidden text-xs sm:inline ${storageStatus === "error" ? "text-[#f0aaa0]" : "text-[#a9bcbd]"}`}
              >
                {storageStatus === "saving"
                  ? "Saving locally…"
                  : storageStatus === "error"
                    ? "Could not save locally"
                    : "Saved locally"}
              </span>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={saveToRoom}
                  disabled={saving || !hasCode}
                  className="rounded-md bg-[#4cb9b2] px-3 py-1.5 text-xs font-semibold text-[#172a32] transition-colors hover:bg-[#71c9c4] disabled:cursor-not-allowed disabled:opacity-45"
                  title={
                    hasCode
                      ? "Create a collaborative room from this draft"
                      : "Add code before creating a room"
                  }
                >
                  {saving ? "Creating…" : "Create room"}
                </button>
              ) : (
                <Link
                  to="/login?next=%2Fscratchpad"
                  className="rounded-md bg-[#4cb9b2] px-3 py-1.5 text-xs font-semibold text-[#172a32] transition-colors hover:bg-[#71c9c4]"
                >
                  Sign in to create a room
                </Link>
              )}
              <button
                type="button"
                onClick={clearCode}
                disabled={!hasCode}
                className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[#d7e5e3] transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-40"
                title="Clear all three editors"
              >
                Reset
              </button>
            </div>
          }
        />
      </div>
    </div>
  );
}

export default ScratchpadPage;
