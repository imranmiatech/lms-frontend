import { useEffect, useRef, useState } from "react";
import AgoraRTC, {
  IAgoraRTCClient,
  IAgoraRTCRemoteUser,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  ILocalVideoTrack,
} from "agora-rtc-sdk-ng";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import ControlBar from "./ControlBar";
import ParticipantGrid from "./ParticipantGrid";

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
  onLeave: () => void;
}

export default function VideoClassRoom({
  agoraCredentials,
  screenShareCredentials,
  role,
  lessonTitle = "Live Class",
  mentorName = "Tutor",
  onLeave,
}: VideoClassRoomProps) {
  // Main Client
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localAudioTrackRef = useRef<IMicrophoneAudioTrack | null>(null);
  const localVideoTrackRef = useRef<ICameraVideoTrack | null>(null);

  // Screen Share Client
  const screenClientRef = useRef<IAgoraRTCClient | null>(null);
  const screenTrackRef = useRef<ILocalVideoTrack | null>(null);

  const [remoteUsers, setRemoteUsers] = useState<IAgoraRTCRemoteUser[]>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [status, setStatus] = useState("Connecting to live class...");

  const isJoiningRef = useRef(false);
  const isJoinedRef = useRef(false);

  useEffect(() => {
    if (isJoiningRef.current || isJoinedRef.current) return;

    let cancelled = false;
    const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
    clientRef.current = client;
    isJoiningRef.current = true;

    const handleUserPublished = async (
      user: IAgoraRTCRemoteUser,
      mediaType: "audio" | "video"
    ) => {
      await client.subscribe(user, mediaType);
      
      if (mediaType === "video") {
        setRemoteUsers(Array.from(client.remoteUsers));
        // We let the ParticipantGrid component handle the play() using a ref.
      }
      if (mediaType === "audio") {
        user.audioTrack?.play();
      }
    };

    const handleUserUnpublished = () => {
      setRemoteUsers(Array.from(client.remoteUsers));
    };

    const joinClass = async () => {
      try {
        client.on("user-published", handleUserPublished);
        client.on("user-unpublished", handleUserUnpublished);
        client.on("user-left", handleUserUnpublished);

        setStatus("Joining channel...");
        await client.join(
          agoraCredentials.appId,
          agoraCredentials.channelName,
          agoraCredentials.token,
          agoraCredentials.uid
        );

        if (cancelled) return;

        setStatus("Starting camera and microphone...");
        const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();

        if (cancelled) {
          audioTrack.close();
          videoTrack.close();
          return;
        }

        localAudioTrackRef.current = audioTrack;
        localVideoTrackRef.current = videoTrack;
        
        await client.publish([audioTrack, videoTrack]);

        isJoinedRef.current = true;
        setIsJoined(true);
        setStatus("You are in the live class");
      } catch (error) {
        console.error("Failed to join Agora class:", error);
        toast.error("Could not join the live class.");
        setStatus("Failed to join class");
      } finally {
        isJoiningRef.current = false;
      }
    };

    joinClass();

    return () => {
      cancelled = true;
      client.removeAllListeners();
      
      localAudioTrackRef.current?.close();
      localVideoTrackRef.current?.close();
      localAudioTrackRef.current = null;
      localVideoTrackRef.current = null;

      if (isJoinedRef.current || isJoiningRef.current) {
        client.leave().catch(console.error);
      }

      // Cleanup screen share
      if (screenTrackRef.current) {
        screenTrackRef.current.close();
        screenTrackRef.current = null;
      }
      if (screenClientRef.current) {
        screenClientRef.current.leave().catch(console.error);
      }

      isJoinedRef.current = false;
      isJoiningRef.current = false;
    };
  }, [agoraCredentials]);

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
        const screenClient = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
        screenClientRef.current = screenClient;

        await screenClient.join(
          screenShareCredentials.appId,
          screenShareCredentials.channelName,
          screenShareCredentials.token,
          screenShareCredentials.uid
        );

        const screenTrackResult = await AgoraRTC.createScreenVideoTrack(
          { encoderConfig: "1080p_1" },
          "auto"
        );
        
        const trackToPublish = Array.isArray(screenTrackResult)
          ? screenTrackResult[0]
          : screenTrackResult;
        
        screenTrackRef.current = trackToPublish;

        await screenClient.publish(trackToPublish);

        // Handle browser "Stop sharing" button
        trackToPublish.on("track-ended", async () => {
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
      if (screenTrackRef.current) {
        if (screenClientRef.current) {
          await screenClientRef.current.unpublish(screenTrackRef.current);
        }
        screenTrackRef.current.close();
        screenTrackRef.current = null;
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
      <div className="flex-1 overflow-hidden relative pt-24 pb-4 px-4 sm:px-6 z-0">
        <ParticipantGrid
          localVideoTrack={localVideoTrackRef.current}
          localAudioTrack={localAudioTrackRef.current}
          remoteUsers={remoteUsers}
          isCameraOn={isCameraOn}
        />
        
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
          role={role}
          toggleMic={toggleMic}
          toggleCamera={toggleCamera}
          toggleScreenShare={toggleScreenShare}
          onLeave={handleLeave}
        />
      </div>
    </div>
  );
}
