import { useEffect, useRef, useState, useCallback } from "react";
import { Socket } from "socket.io-client";

export interface RoomContext {
  roomType: "GROUP" | "PRIVATE";
  courseId?: string;
  curriculumIndex?: number;
  paymentId?: string;
}

interface UseLiveClassPresenceProps {
  socket: Socket | null;
  isConnected: boolean;
  myName: string;
  roomContext?: RoomContext;
  uid?: number;
}

export function useLiveClassPresence({
  socket,
  isConnected,
  myName,
  roomContext,
  uid,
}: UseLiveClassPresenceProps) {
  const [userNames, setUserNames] = useState<Record<string, string>>({});
  const socketRef = useRef(socket);
  const isConnectedRef = useRef(isConnected);

  useEffect(() => {
    socketRef.current = socket;
    isConnectedRef.current = isConnected;
  }, [socket, isConnected]);

  const broadcastMyPresence = useCallback(() => {
    if (socketRef.current && isConnectedRef.current && myName && roomContext && uid) {
      console.log("🔥 [Socket] Broadcasting my presence:", { uid, name: myName });
      socketRef.current.emit("live-class:presence", {
        ...roomContext,
        uid,
        name: myName,
      });
    }
  }, [myName, roomContext, uid]);

  useEffect(() => {
    if (!socket || !isConnected) return;

    const handlePresence = (payload: { uid: number; name: string }) => {
      console.log("🔥 [Socket] Received presence:", payload);
      setUserNames((prev) => {
        // If we already know this user's name, do nothing to prevent infinite loops
        if (prev[payload.uid] === payload.name) {
          return prev;
        }

        // We learned a NEW user's name! This means they just joined the socket room.
        // Let's broadcast our own name back so they know ours!
        setTimeout(() => {
          if (socketRef.current && isConnectedRef.current && myName && roomContext && uid) {
            console.log("🔥 [Socket] Broadcasting my presence back (Sync reply):", { uid, name: myName });
            socketRef.current.emit("live-class:presence", {
              ...roomContext,
              uid,
              name: myName,
            });
          }
        }, 1500);

        return {
          ...prev,
          [payload.uid]: payload.name,
        };
      });
    };

    socket.on("live-class:presence", handlePresence);

    // Join the room first so we can send and receive presence broadcasts
    if (roomContext) {
      console.log("🔥 [Socket] Requesting to join room:", roomContext);
      socket.emit("live-class:join", roomContext, (response: any) => {
        console.log("🔥 [Socket] Join response:", response);
        if (response?.event === "live-class:joined") {
          // Broadcast our presence immediately upon joining the socket room
          if (myName && uid) {
            console.log("🔥 [Socket] Broadcasting my presence on join:", { uid, name: myName });
            socket.emit("live-class:presence", {
              ...roomContext,
              uid,
              name: myName,
            });
          }
        }
      });
    }

    return () => {
      socket.off("live-class:presence", handlePresence);
    };
  }, [socket, isConnected, myName, roomContext, uid]);

  return {
    userNames,
    broadcastMyPresence,
  };
}
