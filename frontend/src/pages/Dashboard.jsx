import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCode,
  faMagnifyingGlass,
  faPen,
  faPlus,
  faRotateRight,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/AuthContext";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Modal from "../components/ui/Modal";
import { useRooms } from "../hooks/useRooms";

function Dashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState("");
  const [creating, setCreating] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [renamingRoom, setRenamingRoom] = useState(null);
  const [renaming, setRenaming] = useState(false);
  const [search, setSearch] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");

  const {
    rooms,
    loading,
    loadError,
    reload,
    createRoom,
    deleteRoom,
    renameRoom,
  } = useRooms();

  const filteredRooms = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return rooms
      .filter((room) => {
        const matchesName = (room.name || "Untitled room")
          .toLowerCase()
          .includes(normalizedSearch);
        const matchesVisibility =
          visibilityFilter === "all" ||
          (visibilityFilter === "public" ? room.isPublic : !room.isPublic);
        return matchesName && matchesVisibility;
      })
      .sort(
        (first, second) =>
          new Date(second.updatedAt).getTime() -
          new Date(first.updatedAt).getTime(),
      );
  }, [rooms, search, visibilityFilter]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setCreating(true);

    try {
      const room = await createRoom(newRoomName.trim());
      if (room) navigate(`/app?room=${room._id}`);
    } catch (error) {
      console.error("Create room error:", error);
      alert("Failed to create room");
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteRoom = async (roomId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this room? This action cannot be undone.",
      )
    ) {
      return;
    }

    try {
      if (!(await deleteRoom(roomId))) alert("Failed to delete room");
    } catch (error) {
      console.error("Delete room error:", error);
      alert("Failed to delete room");
    }
  };

  const handleRenameRoom = async (e) => {
    e.preventDefault();
    if (!newRoomName.trim() || !renamingRoom) return;

    setRenaming(true);

    try {
      if (await renameRoom(renamingRoom._id, newRoomName.trim())) {
        setShowRenameModal(false);
        setRenamingRoom(null);
        setNewRoomName("");
      } else {
        alert("Failed to rename room");
      }
    } catch (error) {
      console.error("Rename error:", error);
      alert("Failed to rename room");
    } finally {
      setRenaming(false);
    }
  };

  const formatDate = (date) => {
    const timestamp = new Date(date).getTime();
    if (!Number.isFinite(timestamp)) return "Date unavailable";

    const elapsedMinutes = Math.max(
      0,
      Math.floor((Date.now() - timestamp) / 60000),
    );
    if (elapsedMinutes < 1) return "Just now";
    if (elapsedMinutes < 60) return `${elapsedMinutes}m ago`;
    if (elapsedMinutes < 1440) return `${Math.floor(elapsedMinutes / 60)}h ago`;

    return new Date(date).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year:
        new Date(date).getFullYear() === new Date().getFullYear()
          ? undefined
          : "numeric",
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eaf2ef]">
      <Header />

      <main className="flex-1 bg-gradient-to-b from-[#eaf2ef] via-[#f3f7f4] to-[#eaf2ef] px-5 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <section className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.17em] text-[#237c78]">
                Your workspace
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-[#172a32] sm:text-4xl">
                Your rooms
              </h1>
              <p className="mt-2 text-sm text-[#60727a]">
                Welcome back, {user?.username}. Pick up where you left off.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#172a32] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#237c78] sm:self-auto"
            >
              <FontAwesomeIcon icon={faPlus} aria-hidden="true" />
              New room
            </button>
          </section>

          <section
            aria-label="Your rooms"
            className="overflow-hidden rounded-xl border border-[#d5e2dd] bg-[#fbfcfa] shadow-[0_14px_40px_rgba(23,42,50,0.05)]"
          >
            {loading ? (
              <div
                className="divide-y divide-[#e4ebe7]"
                role="status"
                aria-label="Loading rooms"
                aria-live="polite"
              >
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex animate-pulse items-center gap-4 px-5 py-5 sm:px-6"
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#e6eeea]" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-1/3 rounded bg-[#e6eeea]" />
                      <div className="h-3 w-1/5 rounded bg-[#edf2ef]" />
                    </div>
                    <div className="hidden h-7 w-20 rounded-full bg-[#edf2ef] sm:block" />
                  </div>
                ))}
              </div>
            ) : loadError ? (
              <div className="px-6 py-16 text-center">
                <p className="text-base font-semibold text-[#172a32]">
                  Your rooms couldn’t be loaded
                </p>
                <p className="mt-2 text-sm text-[#60727a]">
                  Check your connection and try again.
                </p>
                <button
                  type="button"
                  onClick={reload}
                  className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#c9dbd5] px-3.5 py-2 text-sm font-semibold text-[#172a32] transition-colors hover:bg-[#edf4f1]"
                >
                  <FontAwesomeIcon icon={faRotateRight} aria-hidden="true" />
                  Try again
                </button>
              </div>
            ) : rooms.length === 0 ? (
              <div className="px-6 py-16 text-center sm:py-20">
                <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#e4f0ec] text-[#237c78]">
                  <FontAwesomeIcon icon={faCode} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-[#172a32]">
                  Start your first room
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#60727a]">
                  Create a shared workspace for your next idea. You can invite
                  collaborators whenever you’re ready.
                </p>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(true)}
                  className="mt-6 rounded-lg bg-[#172a32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
                >
                  Create a room
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-4 border-b border-[#e2eae6] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div>
                    <h2 className="font-semibold text-[#172a32]">All rooms</h2>
                    <p className="mt-0.5 text-xs text-[#718186]">
                      {rooms.length} {rooms.length === 1 ? "workspace" : "workspaces"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <label className="relative block sm:w-64">
                      <span className="sr-only">Search rooms</span>
                      <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#809095]"
                      />
                      <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search rooms"
                        className="w-full rounded-md border border-[#d5e2dd] bg-white py-2 pl-9 pr-9 text-sm text-[#172a32] placeholder:text-[#8b9a9c] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/20"
                      />
                      {search && (
                        <button
                          type="button"
                          onClick={() => setSearch("")}
                          aria-label="Clear search"
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#718186] hover:bg-[#edf4f1] hover:text-[#172a32]"
                        >
                          <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
                        </button>
                      )}
                    </label>
                    <div
                      role="group"
                      aria-label="Filter rooms by visibility"
                      className="flex rounded-md border border-[#d5e2dd] bg-[#f2f6f3] p-1"
                    >
                      {[
                        ["all", "All"],
                        ["private", "Private"],
                        ["public", "Public"],
                      ].map(([value, label]) => (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={visibilityFilter === value}
                          onClick={() => setVisibilityFilter(value)}
                          className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                            visibilityFilter === value
                              ? "bg-white text-[#172a32] shadow-sm"
                              : "text-[#718186] hover:text-[#172a32]"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="hidden grid-cols-[minmax(0,1fr)_120px_140px_136px] items-center gap-4 border-b border-[#e7eeea] bg-[#f7f9f7] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#718186] md:grid">
                  <span>Room</span>
                  <span>Access</span>
                  <span>Last edited</span>
                  <span className="text-right">Actions</span>
                </div>

                {filteredRooms.length === 0 ? (
                  <div className="px-6 py-14 text-center">
                    <p className="font-semibold text-[#172a32]">
                      No rooms match those filters
                    </p>
                    <p className="mt-1 text-sm text-[#60727a]">
                      Try another name or visibility filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setVisibilityFilter("all");
                      }}
                      className="mt-4 text-sm font-semibold text-[#237c78] hover:text-[#172a32]"
                    >
                      Clear filters
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#e7eeea]">
                    {filteredRooms.map((room) => (
                      <li
                        key={room._id}
                        className="grid gap-3 px-4 py-4 transition-colors hover:bg-[#f8faf8] sm:px-6 md:grid-cols-[minmax(0,1fr)_120px_140px_136px] md:items-center md:gap-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#d8e8e2] bg-[#edf5f1] text-sm text-[#237c78]">
                            <FontAwesomeIcon icon={faCode} aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => navigate(`/app?room=${room._id}`)}
                              className="block max-w-full truncate text-left text-sm font-semibold text-[#172a32] hover:text-[#237c78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#237c78]"
                            >
                              {room.name || "Untitled room"}
                            </button>
                            <span className="text-xs text-[#849395]">
                              PeerScript workspace
                            </span>
                          </div>
                          <span
                            className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium md:hidden ${
                              room.isPublic
                                ? "bg-[#e5f3ed] text-[#357456]"
                                : "bg-[#edf1ef] text-[#617277]"
                            }`}
                          >
                            {room.isPublic ? "Public" : "Private"}
                          </span>
                        </div>

                        <span className="hidden w-fit items-center gap-1.5 rounded-full bg-[#edf1ef] px-2.5 py-1 text-xs font-medium text-[#617277] md:inline-flex">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${room.isPublic ? "bg-[#4b9a72]" : "bg-[#829093]"}`}
                          />
                          {room.isPublic ? "Public" : "Private"}
                        </span>
                        <span className="pl-[52px] text-xs text-[#718186] md:pl-0">
                          <span className="md:hidden">Edited </span>
                          {formatDate(room.updatedAt)}
                        </span>

                        <div className="flex items-center gap-1 pl-[48px] md:justify-end md:pl-0">
                          <button
                            type="button"
                            onClick={() => navigate(`/app?room=${room._id}`)}
                            className="inline-flex items-center gap-1.5 rounded-md bg-[#172a32] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#29444d]"
                          >
                            Open
                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRenamingRoom(room);
                              setNewRoomName(room.name || "");
                              setShowRenameModal(true);
                            }}
                            aria-label={`Rename ${room.name || "room"}`}
                            title="Rename room"
                            className="grid h-9 w-9 place-items-center rounded-md text-[#718186] transition-colors hover:bg-[#edf4f1] hover:text-[#172a32]"
                          >
                            <FontAwesomeIcon icon={faPen} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRoom(room._id)}
                            aria-label={`Delete ${room.name || "room"}`}
                            title="Delete room"
                            className="grid h-9 w-9 place-items-center rounded-md text-[#9a5a50] transition-colors hover:bg-[#fbefed] hover:text-[#8c352b]"
                          >
                            <FontAwesomeIcon icon={faTrash} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />

      {/* Create Room Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setNewRoomName("");
        }}
        title="Create New Room"
      >
        <form onSubmit={handleCreateRoom} className="space-y-4">
          <div>
            <label
              htmlFor="dashboard-room-name"
              className="mb-2 block text-sm font-semibold text-[#172a32]"
            >
              Room Name
            </label>
            <input
              id="dashboard-room-name"
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="My Awesome Project"
              maxLength={50}
              className="w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/20"
              autoFocus
            />
            <p className="mt-1 text-xs text-[#718186]">
              Leave empty for &quot;Untitled Project N&quot;
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setShowCreateModal(false);
                setNewRoomName("");
              }}
              className="flex-1 rounded-lg border border-[#d5e2dd] px-4 py-2.5 text-sm font-semibold text-[#53656b] transition-colors hover:bg-[#edf4f1]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="flex-1 rounded-lg bg-[#172a32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {creating ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </Modal>
      {/* Rename Room Modal */}
      <Modal
        isOpen={showRenameModal}
        onClose={() => {
          setShowRenameModal(false);
          setRenamingRoom(null);
          setNewRoomName("");
        }}
        title="Rename Room"
      >
        <form onSubmit={handleRenameRoom} className="space-y-4">
          <div>
            <label
              htmlFor="dashboard-rename-room"
              className="mb-2 block text-sm font-semibold text-[#172a32]"
            >
              Room Name
            </label>
            <input
              id="dashboard-rename-room"
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="Enter new name"
              maxLength={50}
              required
              className="w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/20"
              autoFocus
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setShowRenameModal(false);
                setRenamingRoom(null);
                setNewRoomName("");
              }}
              className="flex-1 rounded-lg border border-[#d5e2dd] px-4 py-2.5 text-sm font-semibold text-[#53656b] transition-colors hover:bg-[#edf4f1]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={renaming || !newRoomName.trim()}
              className="flex-1 rounded-lg bg-[#172a32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {renaming ? "Renaming..." : "Rename"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Dashboard;
