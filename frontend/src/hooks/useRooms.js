import { useCallback, useEffect, useState } from "react";
import { api } from "../utils/api";

// The signed-in user's rooms, and the mutations that keep the local list in
// step with the server. Callers decide how to report failures; this only
// reports whether the write landed.
export const useRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const fetchRooms = async () => {
      try {
        const { data } = await api.get("/api/rooms");
        if (!cancelled) {
          setRooms(data.rooms);
          setLoadError(false);
        }
      } catch (error) {
        console.error("Fetch rooms error:", error);
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchRooms();

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const reload = useCallback(() => {
    setLoading(true);
    setReloadKey((previous) => previous + 1);
  }, []);

  const createRoom = useCallback(async (name) => {
    const { data } = await api.post("/api/rooms", {
      name: name,
    });
    return data.room;
  }, []);

  // Functional form: two writes resolving close together would otherwise both
  // start from the list as it was, and the slower one would undo the other.
  const deleteRoom = useCallback(async (roomId) => {
    await api.delete(`/api/rooms/${roomId}`);
    setRooms((previous) => previous.filter((room) => room._id !== roomId));
    return true;
  }, []);

  const renameRoom = useCallback(async (roomId, name) => {
    const { data } = await api.put(`/api/rooms/${roomId}`, { name });
    setRooms((previous) =>
      previous.map((room) =>
        room._id === roomId ? { ...room, name: data.room.name } : room,
      ),
    );
    return true;
  }, []);

  return {
    rooms,
    loading,
    loadError,
    reload,
    createRoom,
    deleteRoom,
    renameRoom,
  };
};
