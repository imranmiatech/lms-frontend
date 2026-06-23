import { useEffect, useRef, useState } from "react";
import AgoraRTC, {
  IAgoraRTCClient,
  IAgoraRTCRemoteUser,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  ILocalVideoTrack,
  ILocalAudioTrack,
} from "agora-rtc-sdk-ng";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import ControlBar from "./ControlBar";
import ParticipantGrid from "./ParticipantGrid";
import LiveChatPanel from "./LiveChatPanel";
import { useLiveClassSocket } from "@/hooks/useLiveClassSocket";

export interface AgoraCredentials {
  appId: string;
  channelName: string;
  uid: number;
  token: string;
}

export interface VideoClassRoomProps {
  agoraCredentials: AgoraCredentials;
  screenShareCredentials?: AgoraCredentials;
  role: "teacher" | "student";
  lessonTitle?: string;
  mentorName?: string;
  studentName?: string;
  roomContext?: {
    roomType: "GROUP" | "PRIVATE";
    courseId?: string;
    curriculumIndex?: number;
    paymentId?: string;
  };
  onLeave: () => void;
}

export default function VideoClassRoom({
  agoraCredentials,
  screenShareCredentials,
  role,
  lessonTitle = "Live Class",
  mentorName = "Tutor",
  studentName = "Student",
  roomContext,
  onLeave,
}: VideoClassRoomProps) {
  // Main Client
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localAudioTrackRef = useRef<IMicrophoneAudioTrack | null>(null);
  const localVideoTrackRef = useRef<ICameraVideoTrack | null>(null);

  // Screen Share Client
  const screenClientRef = useRef<IAgoraRTCClient | null>(null);
  const screenTrackRef = useRef<ILocalVideoTrack | null>(null);
  const screenAudioTrackRef = useRef<ILocalAudioTrack | null>(null);

  const [remoteUsers, setRemoteUsers] = useState<IAgoraRTCRemoteUser[]>([]);
  const [userNames, setUserNames] = useState<Record<string, string>>({});
  const [isJoined, setIsJoined] = useState(false);
  
  const { socket, isConnected } = useLiveClassSocket();
  const socketRef = useRef(socket);
  const isConnectedRef = useRef(isConnected);

  useEffect(() => {
    socketRef.current = socket;
    isConnectedRef.current = isConnected;
  }, [socket, isConnected]);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [status, setStatus] = useState("Connecting to live class...");

  const isJoinedRef = useRef(false);
  const myName = role === "teacher" ? mentorName : studentName;

  // Dedicated useEffect for Socket presence so it doesn't trigger Agora reconnects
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
          if (socketRef.current && isConnectedRef.current && myName && roomContext && agoraCredentials?.uid) {
            console.log("🔥 [Socket] Broadcasting my presence back (Sync reply):", { uid: agoraCredentials.uid, name: myName });
            socketRef.current.emit("live-class:presence", {
              ...roomContext,
              uid: agoraCredentials.uid,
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
          if (myName && agoraCredentials?.uid) {
            console.log("🔥 [Socket] Broadcasting my presence on join:", { uid: agoraCredentials.uid, name: myName });
            socket.emit("live-class:presence", {
              ...roomContext,
              uid: agoraCredentials.uid,
              name: myName,
            });
          }
        }
      });
    }

    return () => {
      socket.off("live-class:presence", handlePresence);
    };
  }, [socket, isConnected, myName, roomContext, agoraCredentials?.uid]);

  const broadcastMyPresence = () => {
    if (socketRef.current && isConnectedRef.current && myName && roomContext && agoraCredentials?.uid) {
      console.log("🔥 [Socket] Broadcasting my presence (Agora triggered):", { uid: agoraCredentials.uid, name: myName });
      socketRef.current.emit("live-class:presence", {
        ...roomContext,
        uid: agoraCredentials.uid,
        name: myName,
      });
    }
  };

  useEffect(() => {
    let cancelled = false;
    let localClient: IAgoraRTCClient | null = null;
    let localAudio: IMicrophoneAudioTrack | null = null;
    let localVideo: ICameraVideoTrack | null = null;



    const handleUserPublished = async (
      user: IAgoraRTCRemoteUser,
      mediaType: "audio" | "video"
    ) => {
      if (!localClient) return;

      // CRITICAL: Prevent subscribing to our OWN screen share stream
      // This causes infinite mirroring, bandwidth exhaustion, and instability!
      if (screenShareCredentials && user.uid === screenShareCredentials.uid) {
        return;
      }

      // Update state immediately so the box appears while subscribing
      setRemoteUsers(Array.from(localClient.remoteUsers));

      await localClient.subscribe(user, mediaType);
      
      if (mediaType === "audio") {
        user.audioTrack?.play();
      }

      setRemoteUsers(Array.from(localClient.remoteUsers));
      // Someone joined/published, remind them of my name!
      broadcastMyPresence();
    };

    const handleUserJoinedOrUnpublished = () => {
      if (!localClient) return;
      setRemoteUsers(Array.from(localClient.remoteUsers));
      // Someone joined/unpublished, remind them of my name just in case!
      broadcastMyPresence();
    };

    const initClass = async () => {
      // 1. Wait out React 18 StrictMode double-mount
      await new Promise((r) => setTimeout(r, 100));
      if (cancelled) return;

      try {
        setStatus("Joining channel...");
        // Use h264 instead of vp8 to prevent flickering/encoding issues on mobile devices
        localClient = AgoraRTC.createClient({ mode: "rtc", codec: "h264" });
        clientRef.current = localClient;

        localClient.on("user-published", handleUserPublished);
        localClient.on("user-joined", handleUserJoinedOrUnpublished);
        localClient.on("user-unpublished", handleUserJoinedOrUnpublished);
        localClient.on("user-left", handleUserJoinedOrUnpublished);

        await localClient.join(
          agoraCredentials.appId,
          agoraCredentials.channelName,
          agoraCredentials.token,
          agoraCredentials.uid
        );

        if (cancelled) return;

        // Initialize remote users who are already in the room
        setRemoteUsers(Array.from(localClient.remoteUsers));

        setStatus("Starting camera and microphone...");
        // 2. Add delay to ensure WaitingRoom has fully released the camera
        await new Promise((r) => setTimeout(r, 500));
        if (cancelled) return;

        let audioTrack: any = undefined;
        let videoTrack: any = undefined;

        try {
          const tracks = await AgoraRTC.createMicrophoneAndCameraTracks();
          audioTrack = tracks[0];
          videoTrack = tracks[1];
        } catch (e: any) {
          console.warn("Failed to get both camera and microphone. Falling back...", e);
          try {
            audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
            toast.success("Joined with microphone only (no camera found).");
          } catch (micErr: any) {
            console.warn("Failed to get microphone. Trying camera...", micErr);
            try {
              videoTrack = await AgoraRTC.createCameraVideoTrack();
              toast.success("Joined with camera only (no microphone found).");
            } catch (camErr: any) {
              console.warn("Failed to get any media devices:", camErr);
              toast("Joined as observer (no camera or microphone found).");
            }
          }
        }

        if (cancelled) {
          if (audioTrack) audioTrack.close();
          if (videoTrack) videoTrack.close();
          return;
        }

        localAudio = audioTrack;
        localVideo = videoTrack;
        localAudioTrackRef.current = audioTrack || null;
        localVideoTrackRef.current = videoTrack || null;
        
        const tracksToPublish = [audioTrack, videoTrack].filter(Boolean);
        if (tracksToPublish.length > 0) {
          await localClient.publish(tracksToPublish);
        }

        if (cancelled) return;

        setIsJoined(true);
        setStatus("You are in the live class");
      } catch (error: any) {
        const errStr = error?.toString?.() || String(error);
        if (cancelled || errStr.includes("OPERATION_ABORTED") || errStr.includes("cancel token")) {
          console.log("Join cancelled or aborted cleanly.");
          return;
        }
        console.error("Failed to join Agora class:", error);
        toast.error("Could not join the live class.");
        setStatus("Failed to join class");
      }
    };

    initClass();

    return () => {
      cancelled = true;
      
      if (localAudio) localAudio.close();
      if (localVideo) localVideo.close();
      
      localAudioTrackRef.current = null;
      localVideoTrackRef.current = null;

      if (localClient) {
        localClient.removeAllListeners();
        localClient.leave().catch(console.error);
      }
      
      // Cleanup screen share
      if (screenTrackRef.current) {
        screenTrackRef.current.close();
        screenTrackRef.current = null;
      }
      if (screenAudioTrackRef.current) {
        screenAudioTrackRef.current.close();
        screenAudioTrackRef.current = null;
      }
      if (screenClientRef.current) {
        screenClientRef.current.leave().catch(console.error);
      }
      
      setIsJoined(false);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agoraCredentials.channelName, agoraCredentials.token]);

  const toggleMic = async () => {
    const nextValue = !isMicOn;
    if (localAudioTrackRef.current) {
      await localAudioTrackRef.current.setEnabled(nextValue);
    }
    setIsMicOn(nextValue);
  };

  const toggleCamera = async () => {
    const nextValue = !isCameraOn;
    if (localVideoTrackRef.current) {
      await localVideoTrackRef.current.setEnabled(nextValue);
    }
    setIsCameraOn(nextValue);
  };

  const toggleScreenShare = async () => {
    if (!screenShareCredentials) {
      toast.error("Screen sharing is not configured for this session.");
      return;
    }

    if (!isScreenSharing) {
      try {
        const screenClient = AgoraRTC.createClient({ mode: "rtc", codec: "h264" });
        screenClientRef.current = screenClient;

        await screenClient.join(
          screenShareCredentials.appId,
          screenShareCredentials.channelName,
          screenShareCredentials.token,
          screenShareCredentials.uid
        );

        let screenTrackResult;
        try {
          // First attempt: try with system audio ('auto')
          screenTrackResult = await AgoraRTC.createScreenVideoTrack(
            { encoderConfig: "1080p_1", optimizationMode: "detail" },
            "auto"
          );
        } catch (err: any) {
          console.warn("Screen share with audio failed, retrying without audio...", err);
          try {
            // Second attempt: fallback for mobile/browsers that don't support system audio share
            screenTrackResult = await AgoraRTC.createScreenVideoTrack(
              { encoderConfig: "1080p_1", optimizationMode: "detail" },
              "disable"
            );
          } catch (fallbackErr: any) {
            console.error("Screen share fallback failed:", fallbackErr);
            toast.error("Screen sharing is not supported on this browser or device.");
            if (screenClientRef.current) await screenClientRef.current.leave();
            return;
          }
        }
        
        let videoTrack;
        let audioTrack;

        if (Array.isArray(screenTrackResult)) {
          videoTrack = screenTrackResult[0];
          audioTrack = screenTrackResult[1];
        } else {
          videoTrack = screenTrackResult;
        }
        
        screenTrackRef.current = videoTrack;
        screenAudioTrackRef.current = audioTrack || null;

        const tracksToPublish = audioTrack ? [videoTrack, audioTrack] : [videoTrack];
        await screenClient.publish(tracksToPublish);

        // Handle browser "Stop sharing" button
        videoTrack.on("track-ended", async () => {
          await stopScreenSharing();
        });

        setIsScreenSharing(true);
      } catch (error) {
        console.error("Failed to start screen share", error);
        toast.error("Failed to start screen sharing.");
      }
    } else {
      await stopScreenSharing();
    }
  };

  const stopScreenSharing = async () => {
    try {
      if (screenClientRef.current) {
        // Collect tracks to unpublish
        const tracksToUnpublish = [];
        if (screenTrackRef.current) tracksToUnpublish.push(screenTrackRef.current);
        if (screenAudioTrackRef.current) tracksToUnpublish.push(screenAudioTrackRef.current);
        
        if (tracksToUnpublish.length > 0) {
          await screenClientRef.current.unpublish(tracksToUnpublish);
        }
      }

      if (screenTrackRef.current) {
        screenTrackRef.current.close();
        screenTrackRef.current = null;
      }
      if (screenAudioTrackRef.current) {
        screenAudioTrackRef.current.close();
        screenAudioTrackRef.current = null;
      }

      if (screenClientRef.current) {
        await screenClientRef.current.leave();
      }
      setIsScreenSharing(false);
    } catch (error) {
      console.error("Failed to stop screen share", error);
    }
  };

  const handleLeave = async () => {
    await stopScreenSharing();
    
    if (localAudioTrackRef.current) {
      localAudioTrackRef.current.close();
      localAudioTrackRef.current = null;
    }
    if (localVideoTrackRef.current) {
      localVideoTrackRef.current.close();
      localVideoTrackRef.current = null;
    }
    
    if (clientRef.current) {
      await clientRef.current.leave();
    }
    
    isJoinedRef.current = false;
    onLeave();
  };

  const isActuallyLoading = !isJoined && status !== "Failed to join class";

  return (
    <div className="flex flex-col h-screen w-full bg-[#111827] text-white overflow-hidden relative">
      {/* Header overlay */}
      <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 z-10 pointer-events-none">
        <div className="flex items-start justify-between">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 inline-flex flex-col pointer-events-auto shadow-xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-xs font-bold text-red-500 tracking-wider uppercase">Live</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              {lessonTitle}
            </h1>
            <p className="text-sm text-gray-300 mt-0.5">
              with {mentorName}
            </p>
          </div>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 overflow-hidden relative flex z-0 pt-24 pb-4 px-4 sm:px-6 gap-4">
        <div className={`flex-1 transition-all duration-300 ${isChatOpen ? "hidden md:flex" : "flex"}`}>
          <ParticipantGrid
            localVideoTrack={localVideoTrackRef.current}
            localAudioTrack={localAudioTrackRef.current}
            localScreenTrack={isScreenSharing ? screenTrackRef.current : null}
            remoteUsers={remoteUsers}
            userNames={userNames}
            isCameraOn={isCameraOn}
          />
        </div>
        
        {/* Chat Panel Overlay/Sidebar */}
        {isChatOpen && roomContext && (
          <div className="w-full md:w-[350px] lg:w-[400px] bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex flex-col shrink-0">
            <LiveChatPanel
              roomContext={roomContext}
              socket={socket}
              isConnected={isConnected}
              onClose={() => setIsChatOpen(false)}
            />
          </div>
        )}
        
        {isActuallyLoading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#111827]/80 backdrop-blur-sm">
            <div className="flex flex-col items-center">
              <Loader2 className="w-12 h-12 animate-spin text-white mb-4" />
              <p className="text-lg font-medium text-white">{status}</p>
            </div>
          </div>
        )}
      </div>

      {/* Control Bar Area */}
      <div className="h-[90px] sm:h-[100px] bg-black/60 backdrop-blur-xl border-t border-white/5 flex items-center justify-center px-4 sm:px-6 shrink-0 z-10">
        <ControlBar
          micOn={isMicOn}
          cameraOn={isCameraOn}
          screenSharing={isScreenSharing}
          toggleMic={toggleMic}
          toggleCamera={toggleCamera}
          toggleScreenShare={toggleScreenShare}
          isChatOpen={isChatOpen}
          toggleChat={() => setIsChatOpen((prev) => !prev)}
          onLeave={handleLeave}
        />
      </div>
    </div>
  );
}
