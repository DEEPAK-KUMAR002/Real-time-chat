import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext.jsx";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState(new Set());

  useEffect(() => {
    if (!isAuthenticated || !token) {
      setOnlineUsers(new Set());
      return undefined;
    }

    const nextSocket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
      auth: { token },
      transports: ["websocket"]
    });

    setSocket(nextSocket);

    nextSocket.on("presence:update", ({ userId, isOnline }) => {
      setOnlineUsers((previous) => {
        const copy = new Set(previous);
        if (isOnline) copy.add(userId);
        else copy.delete(userId);
        return copy;
      });
    });

    return () => {
      nextSocket.disconnect();
      setSocket(null);
    };
  }, [isAuthenticated, token]);

  const value = useMemo(
    () => ({
      socket,
      onlineUsers,
      isUserOnline: (userId) => onlineUsers.has(userId)
    }),
    [socket, onlineUsers]
  );

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);
