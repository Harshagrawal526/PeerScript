import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightFromBracket,
  faCheck,
  faCopy,
  faEllipsis,
  faDownload,
  faComments,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/img.svg";
import { copyToClipboard } from "../../utils/roomUtils";
import { exportAsHTML } from "../../utils/exportUtils";

const RoomHeader = ({
  roomName,
  usersCount,
  connected,
  onLeaveRoom,
  onClearCode,
  onToggleChat,
  isChatOpen,
  html,
  css,
  js,
}) => {
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const notificationTimerRef = useRef(null);
  const copiedTimerRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  useEffect(
    () => () => {
      clearTimeout(notificationTimerRef.current);
      clearTimeout(copiedTimerRef.current);
    },
    [],
  );

  const showNotification = (message, type = "info") => {
    setNotification({ message, type });
    clearTimeout(notificationTimerRef.current);
    notificationTimerRef.current = setTimeout(() => setNotification(null), 3000);
  };

  const handleCopyLink = async () => {
    const success = await copyToClipboard(window.location.href);
    if (success) {
      setCopied(true);
      showNotification("Room link copied to clipboard", "success");
      clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      showNotification("Could not copy the room link", "error");
    }
  };

  const handleExport = () => {
    const result = exportAsHTML(html, css, js);
    showNotification(
      result.message,
      result.success ? "success" : "error",
    );
  };

  const handleMenuAction = (action) => {
    setMenuOpen(false);
    action();
  };

  const actionButtonClass =
    "inline-flex h-9 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium text-[#d7e5e3] transition-colors hover:bg-[#29444d] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cb9b2]";

  return (
    <>
      {notification && (
        <div className="fixed right-4 top-4 z-50" role="status" aria-live="polite">
          <div
            className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium shadow-xl ${
              notification.type === "error"
                ? "border-[#75443d] bg-[#3d2927] text-[#ffd2cb]"
                : "border-[#38515a] bg-[#203941] text-[#e6f2ef]"
            }`}
          >
            {notification.type === "success" && (
              <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
            )}
            {notification.message}
          </div>
        </div>
      )}

      <header
        className={`relative z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#263b42] bg-[#172a32] px-3 text-white sm:px-5 ${isChatOpen ? "md:mr-[var(--chat-width)]" : ""}`}
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="flex shrink-0 items-center gap-2">
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              className="h-8 w-8 object-contain"
            />
            <span className="hidden text-sm font-bold tracking-tight sm:inline">
              PeerScript
            </span>
          </div>
          <span aria-hidden="true" className="hidden h-6 w-px bg-[#38515a] sm:block" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {roomName || "Untitled Project"}
            </p>
            <p className="truncate text-[11px] text-[#a9bcbd] sm:hidden">
              {user?.username || "Collaborative room"}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-2 px-2 text-xs text-[#c4d3d2] sm:flex">
            <span
              className={`h-2 w-2 rounded-full ${connected ? "bg-[#65c99a]" : "bg-[#e9a77b]"}`}
              aria-hidden="true"
            />
            <span>{connected ? "Connected" : "Reconnecting"}</span>
          </div>
          <span className="hidden h-5 w-px bg-[#38515a] sm:block" />
          <span className="hidden whitespace-nowrap px-2 text-xs text-[#c4d3d2] md:inline">
            {usersCount} {usersCount === 1 ? "collaborator" : "collaborators"}
          </span>
          <button
            type="button"
            onClick={handleCopyLink}
            className={`${actionButtonClass} ${copied ? "text-[#71c9c4]" : ""}`}
            aria-label={copied ? "Room link copied" : "Copy room link"}
            title="Copy room link"
          >
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} aria-hidden="true" />
            <span className="hidden lg:inline">{copied ? "Copied" : "Share"}</span>
          </button>
          <button
            type="button"
            onClick={handleExport}
            className={`${actionButtonClass} hidden md:inline-flex`}
            aria-label="Export project as HTML"
            title="Export project as HTML"
          >
            <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
            <span className="hidden lg:inline">Export</span>
          </button>
          <button
            type="button"
            onClick={onToggleChat}
            aria-label={isChatOpen ? "Close room chat" : "Open room chat"}
            aria-pressed={isChatOpen}
            className={`${actionButtonClass} ${isChatOpen ? "bg-[#29444d] text-[#71c9c4]" : ""}`}
            title={isChatOpen ? "Close chat" : "Open chat"}
          >
            <FontAwesomeIcon icon={faComments} aria-hidden="true" />
            <span className="hidden lg:inline">Chat</span>
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label="Room actions"
              aria-expanded={menuOpen}
              className={actionButtonClass}
              title="Room actions"
            >
              <FontAwesomeIcon icon={faEllipsis} aria-hidden="true" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 min-w-44 rounded-lg border border-[#d5e5df] bg-[#fbfcfa] p-1.5 text-[#172a32] shadow-xl">
                <button
                  type="button"
                  onClick={() => handleMenuAction(handleExport)}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-[#edf4f1] md:hidden"
                >
                  <FontAwesomeIcon icon={faDownload} className="w-4 text-[#237c78]" />
                  Export project
                </button>
                <button
                  type="button"
                  onClick={() => handleMenuAction(onClearCode)}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-[#8c514a] hover:bg-[#fbefed]"
                >
                  <FontAwesomeIcon icon={faTrash} className="w-4" />
                  Clear all code
                </button>
                <button
                  type="button"
                  onClick={() => handleMenuAction(onLeaveRoom)}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-[#8c514a] hover:bg-[#fbefed]"
                >
                  <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-4" />
                  Leave room
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default RoomHeader;
