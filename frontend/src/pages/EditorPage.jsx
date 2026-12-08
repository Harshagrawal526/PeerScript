import { useCallback, useState, useRef } from "react";
import { useSearchParams, useNavigate, Navigate, Link } from "react-router-dom";
import Editor from "../components/editor/Editor";
import RoomHeader from "../components/room/RoomHeader";
import Chat from "../components/room/Chat";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";
import { useCollab } from "../hooks/useCollab";
import OutputPanel from "../components/preview/OutputPanel";
import { usePreviewConsole } from "../hooks/usePreviewConsole";
import { useDragResize } from "../hooks/useDragResize";
import { useLivePreview } from "../hooks/useLivePreview";
import { useRoomSession } from "../hooks/useRoomSession";
import Notice from "../components/ui/Notice";

function EditorPage() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roomId = searchParams.get("room");

  // Redirect anonymous users to login, preserving the intended room URL
  if (!user) {
    const next = roomId ? `/app?room=${roomId}` : "/";
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatWidth, setChatWidth] = useState(320);

  const iframeRef = useRef(null);
  const containerRef = useRef(null);
  const { socket, connected } = useSocket();

  const { roomName, usersCount, accessDenied, unavailable } = useRoomSession(
    socket,
    roomId,
  );

  // The editor pane is sized as a percentage of the split container.
  const measureEditorHeight = useCallback((event) => {
    if (!containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    return ((event.clientY - rect.top) / rect.height) * 100;
  }, []);

  const { size: editorHeight, startResize } = useDragResize({
    initial: 54,
    min: 5,
    max: 95,
    measure: measureEditorHeight,
    bodyClass: "resizing",
  });

  const { logs, clearLogs } = usePreviewConsole(iframeRef);

  const collab = useCollab(socket, roomId, user?.username || "Anonymous");

  // Each rebuild re-runs the code, so the previous run's output is stale.
  const { html, css, js, srcDoc } = useLivePreview(collab, clearLogs);

  const clearCode = () => {
    if (!collab) return;
    if (
      window.confirm(
        "Are you sure you want to clear all code? This will affect all users in the room.",
      )
    ) {
      collab.ydoc.transact(() => {
        Object.values(collab.ytexts).forEach((ytext) => {
          ytext.delete(0, ytext.length);
        });
      });
    }
  };

  const leaveRoom = () => {
    if (socket && roomId) {
      socket.emit("leave-room", roomId);
    }
    navigate("/");
  };

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  if (unavailable) {
    return (
      <Notice
        title="This room can't be opened right now"
        titleClassName="text-amber-600"
        message="The server could not load this room's saved code, so it is not showing an empty editor that could overwrite it. Please try again in a moment."
      >
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 cursor-pointer"
        >
          Retry
        </button>
        <Link
          to="/"
          className="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-gray-300"
        >
          Go to Home
        </Link>
      </Notice>
    );
  }

  if (accessDenied) {
    return (
      <Notice
        title="This room is private"
        titleClassName="text-red-600"
        message="Only the room's creator can open it. If this is your room, log in first."
      >
        <Link
          to="/login"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Log In
        </Link>
        <Link
          to="/"
          className="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-gray-300"
        >
          Go to Home
        </Link>
      </Notice>
    );
  }

  if (!roomId) {
    return <Navigate to="/" replace />;
  }

  return (
    <div
      className="flex h-screen flex-col overflow-hidden bg-[#eaf2ef]"
      style={{ "--chat-width": `${chatWidth}px` }}
    >
      <RoomHeader
        roomName={roomName}
        usersCount={usersCount}
        connected={connected}
        onLeaveRoom={leaveRoom}
        onClearCode={clearCode}
        onToggleChat={toggleChat}
        isChatOpen={isChatOpen}
        html={html}
        css={css}
        js={js}
      />

      <div
        ref={containerRef}
        className={`flex min-h-0 flex-1 flex-col overflow-hidden ${isChatOpen ? "md:mr-[var(--chat-width)]" : ""}`}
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
        />
      </div>

      <Chat
        socket={socket}
        roomId={roomId}
        isOpen={isChatOpen}
        onToggle={toggleChat}
        onResize={setChatWidth}
      />
    </div>
  );
}

export default EditorPage;
