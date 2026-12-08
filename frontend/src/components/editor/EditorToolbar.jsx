import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompressAlt,
  faExpandAlt,
  faCopy,
  faDownload,
  faMagic,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

const ACTION_BUTTON =
  "cursor-pointer border-none bg-none px-2 py-1 rounded transition-colors";
const MENU_ITEM =
  "flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-left text-[#172a32] transition-colors hover:bg-[#eaf2ef]";

const confirmed = (active) =>
  `${ACTION_BUTTON} ${
    active
      ? "bg-[#4cb9b2] text-[#172a32]"
      : "text-[#d7e5e3] hover:bg-[#223941]"
  }`;

export default function EditorToolbar({
  label,
  open,
  onToggleOpen,
  status,
  onFormat,
  onCopy,
  onDownload,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const fromMenu = (action) => () => {
    setMenuOpen(false);
    action();
  };

  return (
    <div className="flex items-center justify-between rounded-t-lg border-b border-[#263b42] bg-[#172a32] py-2 pl-4 pr-2 text-white">
      <span className="font-semibold">{label}</span>

      {open ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={confirmed(status === "formatted")}
            onClick={onFormat}
            aria-label={`Format ${label}`}
            title={`Format ${label}`}
          >
            <FontAwesomeIcon icon={faMagic} />
          </button>
          <button
            type="button"
            className={confirmed(status === "copied")}
            onClick={onCopy}
            title={`Copy ${label}`}
          >
            <FontAwesomeIcon icon={faCopy} className="mr-1" />
            {status === "copied" ? "Copied!" : "Copy"}
          </button>
          <button
            type="button"
            className={confirmed(status === "downloaded")}
            onClick={onDownload}
            aria-label={`Download ${label}`}
            title={`Download ${label}`}
          >
            <FontAwesomeIcon icon={faDownload} />
          </button>
          <button
            type="button"
            className={`${ACTION_BUTTON} text-[#d7e5e3] hover:bg-[#223941]`}
            onClick={onToggleOpen}
            aria-label={`Collapse ${label} editor`}
            title="Collapse"
          >
            <FontAwesomeIcon icon={faCompressAlt} />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              className={`${ACTION_BUTTON} text-[#d7e5e3] hover:bg-[#223941]`}
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={`${label} editor options`}
              aria-expanded={menuOpen}
              title="Options"
            >
              <FontAwesomeIcon icon={faBars} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 min-w-[150px] rounded-lg border border-[#d5e5df] bg-[#f7f9f7] py-2 text-[#172a32] shadow-xl">
                <button
                  type="button"
                  onClick={fromMenu(onFormat)}
                  className={MENU_ITEM}
                >
                  <FontAwesomeIcon icon={faMagic} className="text-[#237c78]" />
                  <span>Format</span>
                </button>
                <button
                  type="button"
                  onClick={fromMenu(onCopy)}
                  className={MENU_ITEM}
                >
                  <FontAwesomeIcon icon={faCopy} className="text-[#237c78]" />
                  <span>Copy</span>
                </button>
                <button
                  type="button"
                  onClick={fromMenu(onDownload)}
                  className={MENU_ITEM}
                >
                  <FontAwesomeIcon
                    icon={faDownload}
                    className="text-[#237c78]"
                  />
                  <span>Download</span>
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            className={`${ACTION_BUTTON} text-[#d7e5e3] hover:bg-[#223941]`}
            onClick={onToggleOpen}
            aria-label={`Expand ${label} editor`}
            title="Expand"
          >
            <FontAwesomeIcon icon={faExpandAlt} />
          </button>
        </div>
      )}
    </div>
  );
}
