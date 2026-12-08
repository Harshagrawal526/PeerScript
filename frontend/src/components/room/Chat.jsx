import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { useDragResize } from "../../hooks/useDragResize";
import { useChatMessages } from "../../hooks/useChatMessages";

const MIN_CHAT_WIDTH = 300;
const MAX_CHAT_WIDTH = 480;
const MOBILE_CHAT_WIDTH_PERCENT = 0.82;
const MOBILE_CHAT_MAX_PERCENT = 0.92;

// The panel is anchored to the right edge, so its width is the distance from
// the pointer to that edge.
const measureChatWidth = (event) => window.innerWidth - event.clientX;
const minChatWidth = () =>
  Math.min(MIN_CHAT_WIDTH, window.innerWidth * MOBILE_CHAT_WIDTH_PERCENT);
const maxChatWidth = () =>
  Math.min(MAX_CHAT_WIDTH, window.innerWidth * MOBILE_CHAT_MAX_PERCENT);

const Chat = ({ socket, roomId, isOpen, onToggle, onResize }) => {
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const { isAuthenticated } = useAuth();

  const {
    messages,
    username,
    changeUsername,
    isUsernameSet,
    usernameError,
    claimUsername,
    sendMessage,
  } = useChatMessages(socket, roomId);

  const { size: chatWidth, startResize } = useDragResize({
    initial: Math.min(360, window.innerWidth * 0.86),
    min: minChatWidth,
    max: maxChatWidth,
    measure: measureChatWidth,
    bodyClass: "chat-resizing",
  });

  useEffect(() => {
    onResize?.(chatWidth);
  }, [chatWidth, onResize]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const newHeight = Math.min(textareaRef.current.scrollHeight, 240);
      textareaRef.current.style.height = newHeight + "px";

      if (textareaRef.current.scrollHeight > 240) {
        textareaRef.current.style.overflowY = "auto";
      } else {
        textareaRef.current.style.overflowY = "hidden";
      }
    }
  }, [newMessage]);

  const handleSetUsername = (e) => {
    e.preventDefault();
    claimUsername();
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (sendMessage(newMessage)) {
      setNewMessage("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!isOpen) return null;

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        className="fixed inset-0 z-20 cursor-default bg-[#172a32]/20 md:hidden"
      >
        <span className="sr-only">Close chat panel</span>
      </button>
      <div
        className="fixed right-0 top-0 z-30 flex h-screen flex-col border-l border-[#d5e2dd] bg-[#f7f9f7] shadow-2xl"
        style={{ width: `min(${chatWidth}px, 92vw)` }}
      >
        {/* Resize handle */}
        <div
          onMouseDown={startResize}
          className="chat-resize-handle group absolute left-0 top-0 h-full w-1.5 cursor-ew-resize transition-colors hover:bg-[#4cb9b2]/30"
          style={{ marginLeft: "-3px" }}
        >
          <div className="absolute left-1/2 top-1/2 h-12 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#237c78]/50 transition-colors group-hover:bg-[#237c78]" />
        </div>

        {/* Chat header */}
        <div className="flex items-center justify-between border-b border-[#263b42] bg-[#172a32] px-4 py-3 text-white">
          <div>
            <h3 className="text-sm font-semibold">Room chat</h3>
            <p className="mt-0.5 text-xs text-[#a9bcbd]">
              Messages are visible to everyone here
            </p>
          </div>
          <button
            type="button"
            onClick={onToggle}
            className="grid h-8 w-8 place-items-center rounded-md text-[#c4d3d2] transition-colors hover:bg-[#29444d] hover:text-white"
          >
            <span className="sr-only">Close chat</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Username setup (anonymous users only) */}
        {!isUsernameSet ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <form onSubmit={handleSetUsername} className="w-full">
              <label
                htmlFor="chat-username"
                className="mb-2 block text-sm font-semibold text-[#172a32]"
              >
                {isAuthenticated
                  ? "Setting up your chat..."
                  : "Enter your name to start chatting:"}
              </label>

              {!isAuthenticated && (
                <>
                  <input
                    id="chat-username"
                    type="text"
                    value={username}
                    onChange={(e) => changeUsername(e.target.value)}
                    placeholder="Your name"
                    maxLength={20}
                    className="mb-3 w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-2.5 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/20"
                    autoFocus
                  />
                  {usernameError && (
                    <p className="mb-3 text-sm text-[#8c352b]">
                      {usernameError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#172a32] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
                  >
                    Join Chat
                  </button>
                </>
              )}

              {isAuthenticated && (
                <div className="text-center">
                  <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#d5e5df] border-t-[#237c78]" />
                  <p className="text-sm text-[#60727a]">Please wait…</p>
                </div>
              )}
            </form>
          </div>
        ) : (
          <>
            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#eef4f1] p-4">
              {isAuthenticated && (
                <div className="mb-2 rounded-lg border border-[#d5e5df] bg-white px-3 py-2.5 text-center text-xs text-[#60727a]">
                  Chatting as{" "}
                  <strong className="text-[#172a32]">{username}</strong>
                </div>
              )}

              {messages.length === 0 ? (
                <div className="mt-12 text-center text-[#718186]">
                  <p className="text-sm font-medium text-[#53656b]">
                    No messages yet
                  </p>
                  <p className="mt-1 text-xs">Start the conversation here.</p>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <div key={index}>
                    {msg.type === "system" ? (
                      <div className="my-2 text-center text-xs italic text-[#718186]">
                        {msg.message}
                      </div>
                    ) : (
                      <div
                        className={`flex flex-col ${msg.isOwn ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-lg px-3 py-2 ${
                            msg.isOwn
                              ? "bg-[#237c78] text-white"
                              : "border border-[#dce6e1] bg-white text-[#23343a]"
                          }`}
                        >
                          <p
                            className={`text-xs font-semibold mb-1 ${
                              msg.isOwn ? "text-[#d6f2ee]" : "text-[#237c78]"
                            }`}
                          >
                            {msg.username}
                          </p>
                          <p className="text-sm break-words whitespace-pre-wrap">
                            {msg.message}
                          </p>
                        </div>
                        <span className="mt-1 text-[11px] text-[#849395]">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                    )}
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSendMessage}
              className="border-t border-[#dce6e1] bg-white p-4"
            >
              <div className="flex flex-col gap-2">
                <label htmlFor="room-chat-message" className="sr-only">
                  Chat message
                </label>
                <textarea
                  ref={textareaRef}
                  id="room-chat-message"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message... (Shift+Enter for new line)"
                  className="w-full resize-none rounded-lg border border-[#c9dbd5] px-3 py-2.5 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/20"
                  maxLength={500}
                  rows={1}
                  style={{ minHeight: "40px", maxHeight: "240px" }}
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="w-full rounded-lg bg-[#172a32] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:bg-[#c8d3d0]"
                >
                  Send
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </>
  );
};

export default Chat;
