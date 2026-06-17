import React from "react";
import { Mic, MicOff, Video, VideoOff, MonitorUp, PhoneOff } from "lucide-react";

interface ControlBarProps {
  micOn: boolean;
  cameraOn: boolean;
  screenSharing: boolean;
  role: "teacher" | "student";
  toggleMic: () => void;
  toggleCamera: () => void;
  toggleScreenShare: () => void;
  onLeave: () => void;
}

export default function ControlBar({
  micOn,
  cameraOn,
  screenSharing,
  role,
  toggleMic,
  toggleCamera,
  toggleScreenShare,
  onLeave,
}: ControlBarProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Microphone Toggle */}
      <button
        onClick={toggleMic}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          micOn
            ? "bg-gray-800 hover:bg-gray-700 text-white"
            : "bg-red-500 hover:bg-red-600 text-white"
        }`}
        title={micOn ? "Mute Microphone" : "Unmute Microphone"}
      >
        {micOn ? <Mic size={20} /> : <MicOff size={20} />}
      </button>

      {/* Camera Toggle */}
      <button
        onClick={toggleCamera}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          cameraOn
            ? "bg-gray-800 hover:bg-gray-700 text-white"
            : "bg-red-500 hover:bg-red-600 text-white"
        }`}
        title={cameraOn ? "Turn off Camera" : "Turn on Camera"}
      >
        {cameraOn ? <Video size={20} /> : <VideoOff size={20} />}
      </button>

      {/* Screen Share Toggle - Usually only for teachers, but keeping generic for now based on role */}
      {role === "teacher" && (
        <button
          onClick={toggleScreenShare}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            screenSharing
              ? "bg-green-500 hover:bg-green-600 text-white"
              : "bg-gray-800 hover:bg-gray-700 text-white"
          }`}
          title={screenSharing ? "Stop Sharing Screen" : "Share Screen"}
        >
          <MonitorUp size={20} />
        </button>
      )}

      {/* Leave Button */}
      <button
        onClick={onLeave}
        className="px-6 h-12 bg-red-500 hover:bg-red-600 text-white font-medium rounded-full flex items-center gap-2 transition-all ml-4 shadow-lg shadow-red-500/20"
      >
        <PhoneOff size={18} />
        Leave
      </button>
    </div>
  );
}
