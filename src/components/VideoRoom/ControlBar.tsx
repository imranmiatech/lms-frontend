import { Mic, MicOff, Video, VideoOff, MonitorUp, PhoneOff, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ControlBarProps {
  micOn: boolean;
  cameraOn: boolean;
  screenSharing: boolean;
  role: "teacher" | "student";
  toggleMic: () => void;
  toggleCamera: () => void;
  toggleScreenShare: () => void;
  isChatOpen?: boolean;
  toggleChat?: () => void;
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
  isChatOpen,
  toggleChat,
  onLeave,
}: ControlBarProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Mic Toggle */}
      <Button
        variant="outline"
        onClick={toggleMic}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          micOn
            ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
            : "bg-red-500 border-red-600 text-white hover:bg-red-600"
        }`}
      >
        {micOn ? <Mic size={20} /> : <MicOff size={20} />}
      </Button>

      {/* Camera Toggle */}
      <Button
        variant="outline"
        onClick={toggleCamera}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          cameraOn
            ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
            : "bg-red-500 border-red-600 text-white hover:bg-red-600"
        }`}
      >
        {cameraOn ? <Video size={20} /> : <VideoOff size={20} />}
      </Button>

      {/* Screen Share (Only for Teachers usually, but can be configured) */}
      {role === "teacher" && (
        <Button
          variant="outline"
          onClick={toggleScreenShare}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            screenSharing
              ? "bg-blue-600 border-blue-700 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20"
              : "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
          }`}
        >
          <MonitorUp size={20} />
        </Button>
      )}

      {/* Chat Toggle */}
      {toggleChat && (
        <Button
          variant="outline"
          onClick={toggleChat}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all relative ${
            isChatOpen
              ? "bg-green-600 border-green-700 text-white hover:bg-green-700 shadow-lg shadow-green-500/20"
              : "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
          }`}
        >
          <MessageSquare size={20} />
        </Button>
      )}

      {/* Leave Button */}
      <Button
        variant="destructive"
        onClick={onLeave}
        className="px-6 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center gap-2 text-sm font-semibold transition-all shadow-lg shadow-red-500/20"
      >
        <PhoneOff size={18} />
        <span className="hidden sm:inline">Leave Class</span>
      </Button>
    </div>
  );
}
