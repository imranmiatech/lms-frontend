import { useRef, useState, useEffect } from "react";
import AgoraRTC, { IAgoraRTCClient, ILocalVideoTrack, ILocalAudioTrack } from "agora-rtc-sdk-ng";
import { toast } from "sonner";
import { AgoraCredentials } from "./useAgoraRTC";

export function useAgoraScreenShare(screenShareCredentials?: AgoraCredentials) {
  const screenClientRef = useRef<IAgoraRTCClient | null>(null);
  const screenTrackRef = useRef<ILocalVideoTrack | null>(null);
  const screenAudioTrackRef = useRef<ILocalAudioTrack | null>(null);

  const [isScreenSharing, setIsScreenSharing] = useState(false);

  const stopScreenSharing = async () => {
    try {
      if (screenClientRef.current) {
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

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stopScreenSharing().catch(console.error);
    };
  }, []);

  return {
    isScreenSharing,
    screenTrack: screenTrackRef.current,
    screenAudioTrack: screenAudioTrackRef.current,
    toggleScreenShare,
    stopScreenSharing,
  };
}
