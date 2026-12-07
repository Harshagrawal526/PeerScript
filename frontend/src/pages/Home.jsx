import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { extractRoomIdFromInput } from "../utils/roomUtils";
import htmlImg from "../assets/html.png";
import cssImg from "../assets/css.png";
import jsImg from "../assets/js.png";
import editorImg from "../assets/editor.png";
import Modal from "../components/ui/Modal";
import { api } from "../utils/api";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [roomId, setRoomId] = useState("");
  const [showQuickCreateModal, setShowQuickCreateModal] = useState(false);
  const [quickRoomName, setQuickRoomName] = useState("");
  const [creatingQuick, setCreatingQuick] = useState(false);

  const quickCreateRoom = async () => {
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
    <div className="min-h-screen flex flex-col bg-[#fbfcfa]">
      <Header />

      <main className="flex-1 px-6 py-12 sm:py-16">
        <section className="mx-auto grid max-w-6xl items-center gap-12 py-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-12">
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
              <button
                type="button"
                onClick={quickCreateRoom}
                className="rounded-lg bg-[#172a32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
              >
                Create a room <span aria-hidden="true">↗</span>
              </button>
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

          <div
            className="overflow-hidden rounded-xl border border-[#d5e0e2] bg-white shadow-[0_22px_55px_rgba(32,61,70,0.10)]"
          >
            <img
              src={editorImg}
              alt="PeerScript collaborative editor with HTML, CSS, JavaScript, and live preview panes"
              className="block h-auto w-full"
            />
          </div>
        </section>

        {/* Join a room */}
        <section className="mx-auto mb-16 grid max-w-6xl items-center gap-8 border-y border-[#dce5e7] py-10 md:grid-cols-2">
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
            <button
              type="submit"
              className="rounded-lg bg-[#172a32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
            >
              Join room
            </button>
          </form>
        </section>

        {/* Product features */}
        <section className="mx-auto mb-20 max-w-6xl">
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
                See your teammates’ changes as they happen, without refreshes
                or handoffs.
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

        {/* Languages Section */}
        <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 border-2 border-blue-200 rounded-2xl p-8 md:p-12 max-w-4xl w-full shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Supported Languages
          </h2>
          <div className="flex justify-around items-center flex-wrap gap-8">
            {[
              { img: htmlImg, name: "HTML", color: "text-orange-600" },
              { img: cssImg, name: "CSS", color: "text-blue-600" },
              { img: jsImg, name: "JavaScript", color: "text-yellow-600" },
            ].map((lang, index) => (
              <div
                key={index}
                className="text-center transform hover:scale-110 transition-transform duration-300"
              >
                <div className="bg-white p-6 rounded-xl shadow-lg mb-3 border-2 border-blue-200 hover:border-blue-400 transition-colors">
                  <img
                    src={lang.img}
                    alt={lang.name}
                    className="h-20 w-20 mx-auto object-contain"
                  />
                </div>
                <p className={`text-lg font-semibold ${lang.color}`}>
                  {lang.name}
                </p>
              </div>
            ))}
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
        title="Quick Start - New Room"
      >
        <form onSubmit={handleQuickCreate} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Room Name (Optional)
            </label>
            <input
              type="text"
              value={quickRoomName}
              onChange={(e) => setQuickRoomName(e.target.value)}
              placeholder="Leave empty for auto-numbering"
              maxLength={50}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              autoFocus
            />
            <p className="text-xs text-gray-500 mt-1">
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
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creatingQuick}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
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
