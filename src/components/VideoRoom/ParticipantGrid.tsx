import { useEffect, useRef } from "react";
import {
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  IAgoraRTCRemoteUser,
} from "agora-rtc-sdk-ng";

interface ParticipantGridProps {
  localVideoTrack: ICameraVideoTrack | null;
  localAudioTrack: IMicrophoneAudioTrack | null;
  remoteUsers: IAgoraRTCRemoteUser[];
  isCameraOn: boolean;
}

export default function ParticipantGrid({
  localVideoTrack,
  remoteUsers,
  isCameraOn,
}: ParticipantGridProps) {
  const localVideoRef = useRef<HTMLDivElement>(null);

  // Play local video track when it's available and camera is on
  useEffect(() => {
    if (localVideoTrack && isCameraOn && localVideoRef.current) {
      localVideoTrack.play(localVideoRef.current);
    }
  }, [localVideoTrack, isCameraOn]);

  // Determine grid layout based on participant count
  const totalParticipants = 1 + remoteUsers.length;
  let gridClass = "grid-cols-1";
  if (totalParticipants === 2) gridClass = "grid-cols-1 md:grid-cols-2";
  else if (totalParticipants <= 4) gridClass = "grid-cols-2";
  else if (totalParticipants <= 6) gridClass = "grid-cols-2 md:grid-cols-3";
  else gridClass = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

  return (
    <div className={`grid gap-4 w-full h-full max-h-full ${gridClass}`}>
      {/* Local User */}
      <div className="relative w-full h-full min-h-[200px] bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700/50 group">
        <div ref={localVideoRef} className="w-full h-full object-cover" />
        
        {!isCameraOn && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
            <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center text-2xl font-semibold text-gray-300">
              You
            </div>
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
            <span className="text-white text-sm font-medium">You (Local)</span>
          </div>
        </div>
      </div>

      {/* Remote Users */}
      {remoteUsers.map((user) => (
        <RemoteUserCard key={user.uid} user={user} />
      ))}
    </div>
  );
}

// ─── Component for Individual Remote User ──────────────────────────────────────

function RemoteUserCard({ user }: { user: IAgoraRTCRemoteUser }) {
  const remoteVideoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user.videoTrack && remoteVideoRef.current) {
      user.videoTrack.play(remoteVideoRef.current);
    }
    // Note: Audio track playing is usually handled at the root connection level,
    // but can be safely called here if needed.
  }, [user.videoTrack]);

  return (
    <div className="relative w-full h-full min-h-[200px] bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700/50 group">
      <div ref={remoteVideoRef} className="w-full h-full object-cover" />
      
      {!user.hasVideo && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center text-2xl font-semibold text-gray-300">
            {String(user.uid).slice(0, 2)}
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
          <span className="text-white text-sm font-medium">User {user.uid}</span>
        </div>
      </div>
    </div>
  );
}
