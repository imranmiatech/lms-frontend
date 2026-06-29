import React, { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import Cookies from "js-cookie";
import { API_BASE_URL } from "@/redux/hooks/apiConfig";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentToken } from "@/redux/features/auth/authSlice";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  // Read token from Redux state to ensure reactivity upon login/logout.
  // Fallback to cookie for initial load before state hydration, though Redux should handle this.
  const reduxToken = useAppSelector(useCurrentToken);
  const token = reduxToken || Cookies.get("token");

  useEffect(() => {
    console.log("[Socket Debug] useEffect triggered. Token present?", !!token);

    // Only connect if user is logged in (has token)
    if (!token) {
      console.log("[Socket Debug] No token found. Disconnecting...");
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
      }
      return;
    }

    // Use the API endpoint as socket base URL (socket.io handles WS upgrade automatically)
    const SOCKET_BASE = (import.meta.env.VITE_SOCKET_URL || API_BASE_URL).replace(/\/+$/, "");

    console.log("[Socket Debug] Initializing socket connection...");
    console.log("[Socket Debug] SOCKET_BASE:", SOCKET_BASE);
    console.log("[Socket Debug] Full connection URL:", `${SOCKET_BASE}/chat`);

    const socketInstance = io(`${SOCKET_BASE}/chat`, {
      path: "/socket.io",   // default socket.io path
      auth: { token },
      transports: ["websocket", "polling"], // allow fallback to polling
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketInstance.on("connect", () => {
      console.log("[Socket Debug] ✅ Successfully connected to chat server!");
      console.log("[Socket Debug] Socket ID:", socketInstance.id);
      setIsConnected(true);
    });

    socketInstance.on("disconnect", (reason) => {
      console.log("[Socket Debug] ❌ Disconnected from chat server. Reason:", reason);
      setIsConnected(false);
    });

    socketInstance.on("connect_error", (err) => {
      console.error("[Socket Debug] ⚠️ Connection Error:", err.message);
      console.error("[Socket Debug] ⚠️ Error Object:", err);
      setIsConnected(false);
    });

    setSocket(socketInstance);

    return () => {
      console.log("[Socket Debug] Cleaning up socket connection...");
      socketInstance.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};
