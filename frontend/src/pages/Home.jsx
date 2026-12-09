import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { extractRoomIdFromInput } from "../utils/roomUtils";
import editorImg from "../assets/editor.png";
import Modal from "../components/ui/Modal";
import { api } from "../utils/api";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [roomId, setRoomId] = useState("");
  const [showQuickCreateModal, setShowQuickCreateModal] = useState(false);
  const [quickRoomName, setQuickRoomName] = useState("");
  const [creatingQuick, setCreatingQuick] = useState(false);

  const quickCreateRoom = async () => {
    if (authLoading) return;

    if (isAuthenticated) {
      setShowQuickCreateModal(true);
    } else {
      navigate("/login");
    }
  };

  const handleQuickCreate = async (e) => {
    e.preventDefault();
    setCreatingQuick(true);

    try {
      const { data } = await api.post("/api/rooms", {
        name: quickRoomName || "",
      });
      navigate(`/app?room=${data.room._id}`);
    } catch (error) {
      console.error("Quick create error:", error);
      alert("Could not create the room. Please try again.");
    } finally {
      setCreatingQuick(false);
    }
  };

  const joinRoom = () => {
    if (authLoading) return;

    if (roomId.trim()) {
      const extractedRoomId = extractRoomIdFromInput(roomId.trim());
      if (!isAuthenticated) {
        navigate(`/login?next=/app?room=${extractedRoomId}`);
        return;
      }
      navigate(`/app?room=${extractedRoomId}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eaf2ef]">
      <Header />

      <main className="flex-1 bg-gradient-to-b from-[#eaf2ef] via-[#f7f9f7] to-[#edf4f1] px-6 py-12 sm:py-16">
        <section className="mx-auto grid max-w-6xl items-center gap-12 pb-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:pb-12">
          <div className="animate-fade-in">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#237c78]">
              A shared space for the web
            </p>
            <h1 className="mb-6 text-5xl font-bold leading-[1.04] tracking-tight text-[#172a32] sm:text-6xl">
              Make the web,
              <br />
              together.
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-8 text-[#60727a]">
              A collaborative workspace to write code, see it come to life, and
              build better ideas with your team.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="group relative inline-flex">
                <button
                  type="button"
                  onClick={quickCreateRoom}
                  disabled={authLoading}
                  aria-busy={authLoading}
                  className="rounded-lg bg-[#172a32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Create a room <span aria-hidden="true">→</span>
                </button>
                {authLoading && (
                  <span
                    role="tooltip"
                    className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 w-max -translate-x-1/2 rounded-md bg-[#172a32] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100"
                  >
                    Checking sign-in…
                  </span>
                )}
              </span>
              <a
                href="/scratchpad"
                className="rounded-lg border border-[#d2e0df] bg-white px-5 py-3 text-sm font-semibold text-[#172a32] transition-colors hover:bg-[#f3f8f7]"
              >
                Try the scratchpad
              </a>
            </div>
            <p className="mt-4 text-xs text-[#60727a]">
              No setup. Just share a room and start creating.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#d5e0e2] bg-white shadow-[0_22px_55px_rgba(32,61,70,0.10)]">
            <img
              src={editorImg}
              alt="PeerScript collaborative editor with HTML, CSS, JavaScript, and live preview panes"
              className="block h-auto w-full"
            />
          </div>
        </section>

        {/* Join a room */}
        <section className="mx-auto mb-16 grid max-w-6xl items-center gap-8 rounded-2xl border border-[#d5e5df] bg-[#e3efeb] px-6 py-8 md:grid-cols-2 md:px-8 md:py-10">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#237c78]">
              Pick up where you left off
            </p>
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-[#172a32]">
              Have a room link?
            </h2>
            <p className="max-w-md text-sm leading-6 text-[#60727a]">
              Enter the room ID or paste the full link to join your team.
            </p>
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="mt-4 text-sm font-semibold text-[#237c78] hover:text-[#172a32]"
              >
                Go to your dashboard <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>

          <form
            className="flex w-full gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              joinRoom();
            }}
          >
            <label className="sr-only" htmlFor="room-link">
              Room ID or URL
            </label>
            <input
              id="room-link"
              type="text"
              placeholder="Paste room ID or URL"
              value={roomId}
              onChange={(event) => setRoomId(event.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-[#d2e0df] bg-white px-4 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none"
            />
            <span className="group relative inline-flex">
              <button
                type="submit"
                disabled={authLoading}
                aria-busy={authLoading}
                className="rounded-lg bg-[#172a32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Join room
              </button>
              {authLoading && (
                <span
                  role="tooltip"
                  className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 w-max -translate-x-1/2 rounded-md bg-[#172a32] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100"
                >
                  Checking sign-in…
                </span>
              )}
            </span>
          </form>
        </section>

        {/* Product features */}
        <section className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#237c78]">
                Made for building together
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#172a32] sm:text-4xl">
                Everything stays in sync.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#60727a]">
              A focused workspace with the essentials for turning an idea into
              something you can share.
            </p>
          </div>

          <div className="grid border-y border-[#dce5e7] md:grid-cols-3 md:divide-x md:divide-[#dce5e7]">
            <article className="py-6 md:px-6 md:py-7 md:first:pl-0">
              <p className="mb-5 font-mono text-xs text-[#237c78]">01</p>
              <h3 className="mb-2 text-lg font-semibold text-[#172a32]">
                Edit side by side
              </h3>
              <p className="max-w-sm text-sm leading-6 text-[#60727a]">
                See your teammates’ changes as they happen, without refreshes or
                handoffs.
              </p>
            </article>
            <article className="border-t border-[#dce5e7] py-6 md:border-t-0 md:px-6 md:py-7">
              <p className="mb-5 font-mono text-xs text-[#237c78]">02</p>
              <h3 className="mb-2 text-lg font-semibold text-[#172a32]">
                See it come to life
              </h3>
              <p className="max-w-sm text-sm leading-6 text-[#60727a]">
                Your HTML, CSS, and JavaScript run together in a live preview.
              </p>
            </article>
            <article className="border-t border-[#dce5e7] py-6 md:border-t-0 md:px-6 md:py-7 md:last:pr-0">
              <p className="mb-5 font-mono text-xs text-[#237c78]">03</p>
              <h3 className="mb-2 text-lg font-semibold text-[#172a32]">
                Bring people in
              </h3>
              <p className="max-w-sm text-sm leading-6 text-[#60727a]">
                Share a room link so your collaborators can join the same
                workspace.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />

      {/* Quick Create Room Modal */}
      <Modal
        isOpen={showQuickCreateModal}
        onClose={() => {
          setShowQuickCreateModal(false);
          setQuickRoomName("");
        }}
        title="Create a room"
      >
        <form onSubmit={handleQuickCreate} className="space-y-4">
          <div>
            <label
              htmlFor="quick-room-name"
              className="mb-2 block text-sm font-semibold text-[#172a32]"
            >
              Room name{" "}
              <span className="font-normal text-[#60727a]">(optional)</span>
            </label>
            <input
              id="quick-room-name"
              type="text"
              value={quickRoomName}
              onChange={(e) => setQuickRoomName(e.target.value)}
              placeholder="Leave empty for auto-numbering"
              maxLength={50}
              className="w-full rounded-lg border border-[#d2e0df] bg-white px-3 py-2.5 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/25"
              autoFocus
            />
            <p className="mt-2 text-xs text-[#60727a]">
              Leave empty for &quot;Untitled Project N&quot;
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setShowQuickCreateModal(false);
                setQuickRoomName("");
              }}
              className="flex-1 rounded-lg border border-[#d2e0df] bg-white px-4 py-2.5 text-sm font-medium text-[#172a32] transition-colors hover:bg-[#f0f5f4] focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creatingQuick}
              className="flex-1 rounded-lg bg-[#172a32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2"
            >
              {creatingQuick ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Home;
