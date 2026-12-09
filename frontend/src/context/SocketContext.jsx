import { createContext, useContext, useEffect, useState } from "react";
import io from "socket.io-client";
import { useAuth } from "./AuthContext";
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:3001";
const SocketContext = createContext();
export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setSocket(null);
      return;
    }
    const newSocket = io(SOCKET_URL, { withCredentials: true });

    newSocket.on("connect", () => setConnected(true));

    newSocket.on("disconnect", () => setConnected(false));

    newSocket.on("connect_error", (error) => {
      console.error("Connection error:", error);
    });

    setSocket(newSocket);

    return () => newSocket.close();
  }, [user?.id]); // reconnect on login/logout

  return (
    <SocketContext.Provider value={{ socket, connected }}>
      {children}
    </SocketContext.Provider>
  );
};
