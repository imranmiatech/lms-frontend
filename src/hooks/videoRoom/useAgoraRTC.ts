import { useEffect, useRef, useState } from "react";
import AgoraRTC, {
  IAgoraRTCClient,
  IAgoraRTCRemoteUser,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
} from "agora-rtc-sdk-ng";
import { toast } from "sonner";

export interface AgoraCredentials {
  appId: string;
  channelName: string;
  uid: number;
  token: string;
}

interface UseAgoraRTCProps {
  agoraCredentials: AgoraCredentials;
  screenShareCredentials?: AgoraCredentials;
  broadcastMyPresence: () => void;
}

export function useAgoraRTC({
  agoraCredentials,
  screenShareCredentials,
  broadcastMyPresence,
}: UseAgoraRTCProps) {
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localAudioTrackRef = useRef<IMicrophoneAudioTrack | null>(null);
  const localVideoTrackRef = useRef<ICameraVideoTrack | null>(null);

  const [remoteUsers, setRemoteUsers] = useState<IAgoraRTCRemoteUser[]>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [status, setStatus] = useState("Connecting to live class...");
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);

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
      if (screenShareCredentials && user.uid === screenShareCredentials.uid) {
        return;
      }

      setRemoteUsers(Array.from(localClient.remoteUsers));

      await localClient.subscribe(user, mediaType);

      if (mediaType === "audio") {
        user.audioTrack?.play();
      }

      setRemoteUsers(Array.from(localClient.remoteUsers));
      broadcastMyPresence();
    };

    const handleUserJoinedOrUnpublished = () => {
      if (!localClient) return;
      setRemoteUsers(Array.from(localClient.remoteUsers));
      broadcastMyPresence();
    };

    const initClass = async () => {
      await new Promise((r) => setTimeout(r, 100));
      if (cancelled) return;

      try {
        setStatus("Joining channel...");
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

        setRemoteUsers(Array.from(localClient.remoteUsers));

        setStatus("Starting camera and microphone...");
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

  const leaveRTC = async () => {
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
  };

  return {
    localVideoTrack: localVideoTrackRef.current,
    localAudioTrack: localAudioTrackRef.current,
    remoteUsers,
    isJoined,
    status,
    isMicOn,
    isCameraOn,
    toggleMic,
    toggleCamera,
    leaveRTC,
  };
}
