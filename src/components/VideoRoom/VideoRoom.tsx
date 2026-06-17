import React, { useState, useEffect } from "react";
import AgoraRTC, {
  AgoraRTCProvider,
  useRTCClient,
  useJoin,
  useLocalMicrophoneTrack,
  useLocalCameraTrack,
  usePublish,
} from "agora-rtc-react";
import ControlBar from "./ControlBar";
import ParticipantGrid from "./ParticipantGrid";

// Create Agora Client
const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
// Create a separate client for screen sharing
const screenShareClient = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

interface VideoRoomProps {
  appId: string;
  channelName: string;
  token: string;
  uid: number;
  role: "teacher" | "student";
  onLeave: () => void;
  // Screen share credentials (only for teachers usually)
  screenShareUid?: number;
  screenShareToken?: string;
}

export default function VideoRoom({
  appId,
  channelName,
  token,
  uid,
  role,
  onLeave,
  screenShareUid,
  screenShareToken,
}: VideoRoomProps) {
  return (
    <AgoraRTCProvider client={client}>
      <VideoRoomInner
        appId={appId}
        channelName={channelName}
        token={token}
        uid={uid}
        role={role}
        onLeave={onLeave}
        screenShareUid={screenShareUid}
        screenShareToken={screenShareToken}
      />
    </AgoraRTCProvider>
  );
}

function VideoRoomInner({
  appId,
  channelName,
  token,
  uid,
  role,
  onLeave,
  screenShareUid,
  screenShareToken,
}: VideoRoomProps) {
  const [micOn, setMicOn] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [devicesChecked, setDevicesChecked] = useState(false);

  // Check for devices before attempting to create tracks
  useEffect(() => {
    const checkDevices = async () => {
      try {
        const cams = await AgoraRTC.getCameras();
        const mics = await AgoraRTC.getMicrophones();
        if (cams.length > 0) setCameraOn(true);
        if (mics.length > 0) setMicOn(true);
      } catch (err) {
        console.warn("Failed to get devices", err);
      } finally {
        setDevicesChecked(true);
      }
    };
    checkDevices();
  }, []);

  // Initialize local tracks only after checking devices
  const { localMicrophoneTrack } = useLocalMicrophoneTrack(devicesChecked && micOn);
  const { localCameraTrack } = useLocalCameraTrack(devicesChecked && cameraOn);

  // Join the channel automatically when the component mounts
  useJoin({
    appid: appId,
    channel: channelName,
    token: token,
    uid: uid,
  });

  // Publish local tracks
  usePublish([localMicrophoneTrack, localCameraTrack]);

  // Handle Screen Share toggling
  const toggleScreenShare = async () => {
    if (!screenSharing) {
      if (!screenShareUid || !screenShareToken) {
        console.error("Missing screen share credentials");
        return;
      }
      try {
        await screenShareClient.join(appId, channelName, screenShareToken, screenShareUid);
        const screenTrack = await AgoraRTC.createScreenVideoTrack(
          { encoderConfig: "1080p_1" },
          "auto"
        );
        // Note: createScreenVideoTrack returns a track or an array if audio is included.
        // We handle just the video track for simplicity here.
        const trackToPublish = Array.isArray(screenTrack) ? screenTrack[0] : screenTrack;
        
        await screenShareClient.publish(trackToPublish);
        
        // Handle when user stops screen share from browser controls
        trackToPublish.on("track-ended", async () => {
          await screenShareClient.unpublish(trackToPublish);
          trackToPublish.close();
          await screenShareClient.leave();
          setScreenSharing(false);
        });

        setScreenSharing(true);
      } catch (error) {
        console.error("Failed to start screen share", error);
      }
    } else {
      // Stop screen sharing
      try {
        const localTracks = screenShareClient.localTracks;
        for (const track of localTracks) {
          track.stop();
          track.close();
        }
        await screenShareClient.unpublish(localTracks);
        await screenShareClient.leave();
        setScreenSharing(false);
      } catch (error) {
        console.error("Failed to stop screen share", error);
      }
    }
  };

  const cleanupTracks = () => {
    if (localCameraTrack) {
      localCameraTrack.stop();
      localCameraTrack.close();
    }
    if (localMicrophoneTrack) {
      localMicrophoneTrack.stop();
      localMicrophoneTrack.close();
    }
    if (screenSharing) {
      screenShareClient.localTracks.forEach(track => {
        track.stop();
        track.close();
      });
      screenShareClient.leave();
    }
    client.leave();
  };

  const handleLeave = () => {
    cleanupTracks();
    onLeave();
  };

  // Clean up on unmount without calling onLeave (which navigates)
  useEffect(() => {
    return () => {
      cleanupTracks();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-screen w-full bg-[#111827] text-white overflow-hidden">
      {/* Video Grid */}
      <div className="flex-1 p-4 overflow-hidden">
        <ParticipantGrid
          localCameraTrack={localCameraTrack}
          localMicrophoneTrack={localMicrophoneTrack}
        />
      </div>

      {/* Control Bar */}
      <div className="h-20 bg-gray-900 border-t border-gray-800 flex items-center justify-center px-6">
        <ControlBar
          micOn={micOn}
          cameraOn={cameraOn}
          screenSharing={screenSharing}
          role={role}
          toggleMic={() => setMicOn((prev) => !prev)}
          toggleCamera={() => setCameraOn((prev) => !prev)}
          toggleScreenShare={toggleScreenShare}
          onLeave={handleLeave}
        />
      </div>
    </div>
  );
}
