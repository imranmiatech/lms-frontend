import React from "react";
import { useRemoteUsers, RemoteUser, LocalVideoTrack } from "agora-rtc-react";
interface ParticipantGridProps {
  localCameraTrack: any;
  localMicrophoneTrack: any;
}

export default function ParticipantGrid({
  localCameraTrack,
  localMicrophoneTrack,
}: ParticipantGridProps) {
  // Get remote users from the Agora context
  const remoteUsers = useRemoteUsers();

  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Local Video Stream */}
      <div className="relative w-full h-full min-h-[200px] bg-black rounded-2xl overflow-hidden shadow-lg border border-gray-800 flex items-center justify-center">
        {localCameraTrack ? (
          <LocalVideoTrack
            track={localCameraTrack}
            play={true}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-500 font-medium">Camera Off</div>
        )}
        <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm">
          You
        </div>
      </div>

      {/* Remote Video Streams */}
      {remoteUsers.map((user) => (
        <div
          key={user.uid}
          className="relative w-full h-full min-h-[200px] bg-black rounded-2xl overflow-hidden shadow-lg border border-gray-800"
        >
          <RemoteUser
            user={user}
            playVideo={true}
            playAudio={true}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm">
            {/* Real app would map UID to Name here */}
            User: {user.uid}
          </div>
        </div>
      ))}
    </div>
  );
}
