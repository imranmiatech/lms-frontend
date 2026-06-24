import { useState } from "react";
import { Loader2 } from "lucide-react";
import ControlBar from "./ControlBar";
import ParticipantGrid from "./ParticipantGrid";
import LiveChatPanel from "./LiveChatPanel";
import { useLiveClassSocket } from "@/hooks/useLiveClassSocket";
import { useLiveClassPresence, RoomContext } from "@/hooks/videoRoom/useLiveClassPresence";
import { useAgoraRTC, AgoraCredentials } from "@/hooks/videoRoom/useAgoraRTC";
import { useAgoraScreenShare } from "@/hooks/videoRoom/useAgoraScreenShare";

export interface VideoClassRoomProps {
  agoraCredentials: AgoraCredentials;
  screenShareCredentials?: AgoraCredentials;
  role: "teacher" | "student";
  lessonTitle?: string;
  mentorName?: string;
  studentName?: string;
  roomContext?: RoomContext;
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
  const [isChatOpen, setIsChatOpen] = useState(false);
  const myName = role === "teacher" ? mentorName : studentName;
  const { socket, isConnected } = useLiveClassSocket();

  const { userNames, broadcastMyPresence } = useLiveClassPresence({
    socket,
    isConnected,
    myName,
    roomContext,
    uid: agoraCredentials?.uid,
  });

  const {
    localVideoTrack,
    localAudioTrack,
    remoteUsers,
    isJoined,
    status,
    isMicOn,
    isCameraOn,
    toggleMic,
    toggleCamera,
    leaveRTC,
  } = useAgoraRTC({
    agoraCredentials,
    screenShareCredentials,
    broadcastMyPresence,
  });

  const {
    isScreenSharing,
    screenTrack,
    toggleScreenShare,
    stopScreenSharing,
  } = useAgoraScreenShare(screenShareCredentials);

  const handleLeave = async () => {
    await stopScreenSharing();
    await leaveRTC();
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
            localVideoTrack={localVideoTrack}
            localAudioTrack={localAudioTrack}
            localScreenTrack={isScreenSharing ? screenTrack : null}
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
