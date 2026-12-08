import { useState } from "react";
import ConsolePanel from "./ConsolePanel";

const TABS = [
  { id: "preview", label: "Preview" },
  { id: "console", label: "Console" },
];

export default function OutputPanel({
  srcDoc,
  iframeRef,
  logs,
  onClearLogs,
  isEmpty = false,
  toolbarActions,
}) {
  const [activeTab, setActiveTab] = useState("preview");

  const errorCount = logs.filter((entry) => entry.type === "error").length;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex flex-shrink-0 flex-wrap items-center border-b border-[#263b42] bg-[#172a32] px-2 text-white">
        <div className="flex items-center">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer border-b-2 px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                activeTab === tab.id
                  ? "border-[#4cb9b2] text-white"
                  : "border-transparent text-[#c4d3d2] hover:text-white"
              }`}
            >
              {tab.label}
              {tab.id === "console" && errorCount > 0 && (
                <span className="ml-2 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white align-middle">
                  {errorCount}
                </span>
              )}
            </button>
          ))}
        </div>
        {toolbarActions}
      </div>

      {/* Both panes stay mounted: unmounting the iframe would reload the
          preview and re-run the room's code every time the tab changes. */}
      <div
        className="relative min-h-0 flex-1 overflow-hidden bg-[#eaf2ef]"
      >
        <iframe
          ref={iframeRef}
          srcDoc={srcDoc}
          title="Live code preview"
          aria-hidden={isEmpty || activeTab !== "preview"}
          sandbox="allow-scripts"
          className={`absolute inset-0 w-full h-full border-0 bg-white ${
            activeTab === "preview" ? "" : "invisible"
          }`}
        />
        {isEmpty && activeTab === "preview" && (
          <div
            role="status"
            className="pointer-events-none absolute inset-0 grid place-items-center bg-[#f7f9f7] px-6 text-center"
          >
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#237c78]">
                Live preview
              </p>
              <p className="text-base font-semibold text-[#172a32]">
                Your work will appear here
              </p>
              <p className="mt-2 text-sm text-[#53656b]">
                Add some HTML, CSS, or JavaScript to get started.
              </p>
            </div>
          </div>
        )}
        <div
          className={`absolute inset-0 ${activeTab === "console" ? "" : "invisible"}`}
        >
          <ConsolePanel logs={logs} onClear={onClearLogs} />
        </div>
      </div>
    </div>
  );
}
