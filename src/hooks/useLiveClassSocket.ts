import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import Cookies from "js-cookie";
import { API_BASE_URL } from "@/redux/hooks/apiConfig";

export const useLiveClassSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const token = Cookies.get("token");

    if (!token) {
      console.warn("[LiveClass Socket] No token found. Cannot connect.");
      return;
    }

    const SOCKET_BASE = (import.meta.env.VITE_SOCKET_URL || API_BASE_URL).replace(/\/+$/, "");

    console.log("[LiveClass Socket] Initializing connection to /live-class...");

    const socketInstance = io(`${SOCKET_BASE}/live-class`, {
      path: "/socket.io",
      auth: { token },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketInstance.on("connect", () => {
      console.log("[LiveClass Socket] ✅ Connected! ID:", socketInstance.id);
      setIsConnected(true);
    });

    socketInstance.on("disconnect", (reason) => {
      console.log("[LiveClass Socket] ❌ Disconnected. Reason:", reason);
      setIsConnected(false);
    });

    socketInstance.on("connect_error", (err) => {
      console.error("[LiveClass Socket] ⚠️ Connection Error:", err.message);
      setIsConnected(false);
    });

    setSocket(socketInstance);

    return () => {
      console.log("[LiveClass Socket] Cleaning up connection...");
      socketInstance.disconnect();
    };
  }, []);

  return { socket, isConnected };
};
