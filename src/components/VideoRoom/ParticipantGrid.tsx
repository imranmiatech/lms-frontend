import { useEffect, useRef, useState } from "react";
import {
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  IAgoraRTCRemoteUser,
  ILocalVideoTrack,
} from "agora-rtc-sdk-ng";
import { Pin, PinOff } from "lucide-react";

interface ParticipantGridProps {
  localVideoTrack: ICameraVideoTrack | null;
  localAudioTrack: IMicrophoneAudioTrack | null;
  localScreenTrack?: ILocalVideoTrack | null;
  remoteUsers: IAgoraRTCRemoteUser[];
  userNames?: Record<string, string>;
  isCameraOn: boolean;
}

type ParticipantId = "local-video" | "local-screen" | string | number;

export default function ParticipantGrid({
  localVideoTrack,
  localScreenTrack,
  remoteUsers,
  userNames = {},
  isCameraOn,
}: ParticipantGridProps) {
  const [pinnedId, setPinnedId] = useState<ParticipantId | null>(null);

  // Auto-pin logic for screen shares
  useEffect(() => {
    if (localScreenTrack) {
      // Always pin local screen share when it starts
      setPinnedId("local-screen");
    } else if (remoteUsers.length > 1 && !pinnedId) {
      // In a private lesson (max 2 people normally), if there is a 2nd remote stream, 
      // it's highly likely to be the teacher's screen share. Let's auto-pin it.
      setPinnedId(remoteUsers[remoteUsers.length - 1].uid);
    } else if (!localScreenTrack && pinnedId === "local-screen") {
      // If local screen share stops and it was pinned, unpin it
      setPinnedId(null);
    } else if (pinnedId !== "local-screen" && pinnedId !== "local-video") {
      // If a remote user was pinned but they left, unpin
      const stillExists = remoteUsers.some((u) => u.uid === pinnedId);
      if (!stillExists) setPinnedId(null);
    }
  }, [localScreenTrack, remoteUsers, pinnedId]);

  const handlePin = (id: ParticipantId) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  const getSpotlightContent = () => {
    if (pinnedId === "local-screen" && localScreenTrack) {
      return (
        <LocalVideoCard
          track={localScreenTrack}
          label="Your Screen"
          isCameraOn={true}
          isScreen={true}
          isPinned={true}
          onPin={() => handlePin("local-screen")}
        />
      );
    }
    if (pinnedId === "local-video") {
      return (
        <LocalVideoCard
          track={localVideoTrack}
          label="You (Local)"
          isCameraOn={isCameraOn}
          isScreen={false}
          isPinned={true}
          onPin={() => handlePin("local-video")}
        />
      );
    }
    const remoteUser = remoteUsers.find((u) => u.uid === pinnedId);
    if (remoteUser) {
      return (
        <RemoteUserCard
          user={remoteUser}
          name={userNames[remoteUser.uid] || "Remote User"}
          isPinned={true}
          onPin={() => handlePin(remoteUser.uid)}
        />
      );
    }
    return null;
  };

  const spotlightContent = getSpotlightContent();
  const isSpotlightMode = !!spotlightContent;

  // Determine grid layout based on participant count for Grid Mode
  const totalParticipants = 1 + (localScreenTrack ? 1 : 0) + remoteUsers.length;
  let gridClass = "";
  if (totalParticipants === 1) gridClass = "flex items-center justify-center";
  else if (totalParticipants === 2) gridClass = "grid grid-cols-1 md:grid-cols-2 grid-rows-2 md:grid-rows-1";
  else if (totalParticipants <= 4) gridClass = "grid grid-cols-2 grid-rows-2";
  else if (totalParticipants <= 6) gridClass = "grid grid-cols-2 md:grid-cols-3 grid-rows-3 md:grid-rows-2";
  else gridClass = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

  return (
    <div className="flex flex-col md:flex-row w-full h-full gap-4 max-h-full">
      {isSpotlightMode ? (
        <>
          {/* Spotlight Area */}
          <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-700/50 min-h-[40vh] md:min-h-0 relative">
            {spotlightContent}
          </div>

          {/* Sidebar / Bottom bar Area */}
          <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-y-auto w-full md:w-[240px] lg:w-[300px] shrink-0 p-1 custom-scrollbar">
            {pinnedId !== "local-screen" && localScreenTrack && (
              <div className="w-[160px] md:w-full h-[120px] md:h-[200px] shrink-0">
                <LocalVideoCard
                  track={localScreenTrack}
                  label="Your Screen"
                  isCameraOn={true}
                  isScreen={true}
                  isPinned={false}
                  onPin={() => handlePin("local-screen")}
                />
              </div>
            )}
            
            {pinnedId !== "local-video" && (
              <div className="w-[160px] md:w-full h-[120px] md:h-[200px] shrink-0">
                <LocalVideoCard
                  track={localVideoTrack}
                  label="You (Local)"
                  isCameraOn={isCameraOn}
                  isScreen={false}
                  isPinned={false}
                  onPin={() => handlePin("local-video")}
                />
              </div>
            )}
            
            {remoteUsers
              .filter((u) => u.uid !== pinnedId)
              .map((user) => (
                <div
                  key={user.uid}
                  className="w-[160px] md:w-full h-[120px] md:h-[200px] shrink-0"
                >
                  <RemoteUserCard
                    user={user}
                    name={userNames[user.uid] || "Remote User"}
                    isPinned={false}
                    onPin={() => handlePin(user.uid)}
                  />
                </div>
              ))}
          </div>
        </>
      ) : (
        /* Standard Grid Mode */
        <div className={`gap-4 w-full h-full ${gridClass}`}>
          {localScreenTrack && (
            <div className="w-full h-full min-h-[200px] flex-1">
              <LocalVideoCard
                track={localScreenTrack}
                label="Your Screen"
                isCameraOn={true}
                isScreen={true}
                isPinned={false}
                onPin={() => handlePin("local-screen")}
              />
            </div>
          )}
          <div className="w-full h-full min-h-[200px] flex-1">
            <LocalVideoCard
              track={localVideoTrack}
              label="You (Local)"
              isCameraOn={isCameraOn}
              isScreen={false}
              isPinned={false}
              onPin={() => handlePin("local-video")}
            />
          </div>
          {remoteUsers.map((user) => (
            <div key={user.uid} className="w-full h-full min-h-[200px] flex-1">
              <RemoteUserCard
                user={user}
                name={userNames[user.uid] || "Remote User"}
                isPinned={false}
                onPin={() => handlePin(user.uid)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Local Video Card Component ─────────────────────────────────────────────

interface LocalVideoCardProps {
  track: ICameraVideoTrack | ILocalVideoTrack | null;
  label: string;
  isCameraOn: boolean;
  isScreen: boolean;
  isPinned: boolean;
  onPin: () => void;
}

function LocalVideoCard({
  track,
  label,
  isCameraOn,
  isScreen,
  isPinned,
  onPin,
}: LocalVideoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (track && isCameraOn && containerRef.current) {
      // Use "contain" for screen shares so it doesn't crop.
      // Allow "cover" for cameras to fill the box, unless it's pinned to spotlight.
      track.play(containerRef.current, { fit: isScreen || isPinned ? "contain" : "cover" });
    }

    return () => {
      if (track) {
        track.stop();
      }
    };
  }, [track, isCameraOn]);

  return (
    <div
      className={`relative w-full h-full bg-gray-800 rounded-2xl overflow-hidden shadow-lg border group ${
        isScreen ? "border-blue-500/50" : "border-gray-700/50"
      }`}
    >
      <div
        ref={containerRef}
        className={`w-full h-full ${isScreen ? "object-contain" : "object-cover"}`}
      />

      {!isCameraOn && !isScreen && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-700 rounded-full flex items-center justify-center text-xl md:text-2xl font-semibold text-gray-300">
            You
          </div>
        </div>
      )}

      {/* Overlays */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPin();
          }}
          className={`p-2 rounded-full backdrop-blur-md border transition-all ${
            isPinned
              ? "bg-blue-600/80 border-blue-400 text-white"
              : "bg-black/50 border-white/10 text-white hover:bg-black/70"
          }`}
          title={isPinned ? "Unpin" : "Pin to Spotlight"}
        >
          {isPinned ? <PinOff size={18} /> : <Pin size={18} />}
        </button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
        <div
          className={`backdrop-blur-md px-3 py-1.5 rounded-lg border shadow-sm ${
            isScreen ? "bg-blue-600/90 border-blue-400/50" : "bg-black/60 border-white/10"
          }`}
        >
          <span className="text-white text-xs md:text-sm font-medium tracking-wide">{label}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Remote User Card Component ─────────────────────────────────────────────

interface RemoteUserCardProps {
  user: IAgoraRTCRemoteUser;
  name: string;
  isPinned: boolean;
  onPin: () => void;
}

function RemoteUserCard({ user, name, isPinned, onPin }: RemoteUserCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user.videoTrack && containerRef.current) {
      // Use "contain" if pinned (spotlight) to prevent aggressive cropping of screen shares
      user.videoTrack.play(containerRef.current, { fit: isPinned ? "contain" : "cover" });
    }

    return () => {
      if (user.videoTrack) {
        user.videoTrack.stop();
      }
    };
  }, [user.videoTrack, user.hasVideo]);

  return (
    <div className="relative w-full h-full bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700/50 group">
      <div ref={containerRef} className="w-full h-full object-cover" />

      {!user.hasVideo && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-[#185D4B] rounded-full flex items-center justify-center text-xl md:text-2xl font-bold text-white shadow-inner">
            {name.charAt(0).toUpperCase()}
          </div>
        </div>
      )}

      {/* Overlays */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPin();
          }}
          className={`p-2 rounded-full backdrop-blur-md border transition-all ${
            isPinned
              ? "bg-blue-600/80 border-blue-400 text-white"
              : "bg-black/50 border-white/10 text-white hover:bg-black/70"
          }`}
          title={isPinned ? "Unpin" : "Pin to Spotlight"}
        >
          {isPinned ? <PinOff size={18} /> : <Pin size={18} />}
        </button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
        <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-sm">
          <span className="text-white text-xs md:text-sm font-medium tracking-wide">
            {name}
          </span>
        </div>
      </div>
    </div>
  );
}
