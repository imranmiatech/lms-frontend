import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import AgoraRTC, {
  IAgoraRTCClient,
  IAgoraRTCRemoteUser,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  UID,
} from "agora-rtc-sdk-ng";
import { Mic, MicOff, PhoneOff, Video, VideoOff } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  getAgoraAppId,
  getAgoraRtcToken,
  useCreateAgoraRtcTokenMutation,
  useGetAgoraConfigQuery,
} from "@/redux/features/agora/agoraApi";

interface LiveClassState {
  lesson?: {
    id?: string;
    title?: string;
    courseTitle?: string;
    courseId?: string;
    curriculumIndex?: number;
    tutor?: {
      name?: string;
    };
    mentor?: string;
  };
}

const getNumberParam = (value: string | null) => {
  if (!value) return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export default function LiveClass() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const state = (location.state || {}) as LiveClassState;
  const lesson = state.lesson;

  const courseId = lesson?.courseId || searchParams.get("courseId") || "";
  const curriculumIndex =
    lesson?.curriculumIndex ?? getNumberParam(searchParams.get("curriculumIndex"));
  const channelName = useMemo(
    () => `lesson-${courseId}-${curriculumIndex}`,
    [courseId, curriculumIndex],
  );
  const title =
    lesson?.title ||
    lesson?.courseTitle ||
    searchParams.get("title") ||
    "Live class";
  const mentorName =
    lesson?.tutor?.name || lesson?.mentor || searchParams.get("mentor") || "Tutor";

  const { data: configData, isLoading: isConfigLoading } = useGetAgoraConfigQuery();
  const [createRtcToken] = useCreateAgoraRtcTokenMutation();

  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const localAudioTrackRef = useRef<IMicrophoneAudioTrack | null>(null);
  const localVideoTrackRef = useRef<ICameraVideoTrack | null>(null);
  const uidRef = useRef(Math.floor(Math.random() * 1_000_000_000));
  const isJoiningRef = useRef(false);
  const isJoinedRef = useRef(false);

  const [remoteUsers, setRemoteUsers] = useState<IAgoraRTCRemoteUser[]>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [status, setStatus] = useState("Preparing live class...");

  useEffect(() => {
    if (!courseId) {
      toast.error("Lesson channel information is missing.");
      navigate("/student/my-lesson");
    }
  }, [courseId, navigate]);

  useEffect(() => {
    const appId = getAgoraAppId(configData);

    if (!appId || !courseId || isJoiningRef.current || isJoinedRef.current) {
      return;
    }

    let cancelled = false;
    const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
    clientRef.current = client;
    isJoiningRef.current = true;

    const handleUserPublished = async (
      user: IAgoraRTCRemoteUser,
      mediaType: "audio" | "video",
    ) => {
      await client.subscribe(user, mediaType);

      if (mediaType === "video") {
        setRemoteUsers(Array.from(client.remoteUsers));
        window.setTimeout(() => {
          user.videoTrack?.play(`remote-video-${user.uid}`);
        }, 0);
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
        setStatus("Requesting class access...");
        const tokenResponse = await createRtcToken({
          channelName,
          uid: uidRef.current,
          role: "publisher",
          expireSeconds: 3600,
        }).unwrap();
        const token = getAgoraRtcToken(tokenResponse);

        if (!token) {
          throw new Error("Agora token was not returned by the server.");
        }

        client.on("user-published", handleUserPublished);
        client.on("user-unpublished", handleUserUnpublished);
        client.on("user-left", handleUserUnpublished);

        setStatus("Joining live class...");
        await client.join(appId, channelName, token, uidRef.current);

        if (cancelled) return;

        setStatus("Starting camera and microphone...");
        const [audioTrack, videoTrack] =
          await AgoraRTC.createMicrophoneAndCameraTracks();

        if (cancelled) {
          audioTrack.close();
          videoTrack.close();
          return;
        }

        localAudioTrackRef.current = audioTrack;
        localVideoTrackRef.current = videoTrack;
        videoTrack.play("local-video");
        await client.publish([audioTrack, videoTrack]);

        isJoinedRef.current = true;
        setIsJoined(true);
        setStatus("You are in the live class");
      } catch (error) {
        console.error("Failed to join Agora class:", error);
        toast.error(
          error instanceof Error
            ? error.message
            : "Could not join the live class.",
        );
        setStatus("Could not join the live class");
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
        client.leave().catch((error) => {
          console.error("Failed to leave Agora channel:", error);
        });
      }

      isJoinedRef.current = false;
      isJoiningRef.current = false;
    };
  }, [channelName, configData, courseId, createRtcToken]);

  useEffect(() => {
    remoteUsers.forEach((user) => {
      user.videoTrack?.play(`remote-video-${user.uid}`);
    });
  }, [remoteUsers]);

  const toggleMic = async () => {
    const nextValue = !isMicOn;
    await localAudioTrackRef.current?.setEnabled(nextValue);
    setIsMicOn(nextValue);
  };

  const toggleCamera = async () => {
    const nextValue = !isCameraOn;
    await localVideoTrackRef.current?.setEnabled(nextValue);
    setIsCameraOn(nextValue);
  };

  const leaveClass = async () => {
    localAudioTrackRef.current?.close();
    localVideoTrackRef.current?.close();
    localAudioTrackRef.current = null;
    localVideoTrackRef.current = null;
    await clientRef.current?.leave();
    isJoinedRef.current = false;
    navigate("/student/my-lesson");
  };

  const isLoading = isConfigLoading || (!isJoined && status !== "Could not join the live class");

  return (
    <div className="min-h-[calc(100vh-92px)] bg-[#F6F7F4] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <div className="flex flex-col gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#EC8936]">Live class</p>
            <h1 className="text-2xl font-semibold text-[#111827]">{title}</h1>
            <p className="text-sm text-[#4B5563]">with {mentorName}</p>
          </div>
          <div className="rounded-full bg-[#EAF4EF] px-4 py-2 text-sm font-medium text-[#13322B]">
            {channelName}
          </div>
        </div>

        <div className="grid min-h-[540px] gap-4 lg:grid-cols-[1fr_320px]">
          <div className="relative overflow-hidden rounded-2xl bg-[#111827] shadow-sm">
            <div
              id="local-video"
              className="h-full min-h-[420px] w-full bg-[#111827]"
            />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#111827]/80 px-6 text-center text-white">
                <div>
                  <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                  <p className="text-lg font-medium">{status}</p>
                </div>
              </div>
            )}
            {!isCameraOn && isJoined && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#111827] text-white">
                Camera is off
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <h2 className="mb-3 text-base font-semibold text-[#111827]">
                Participants
              </h2>
              <div className="flex flex-col gap-3">
                <div className="rounded-xl bg-[#F3F4F6] px-4 py-3 text-sm font-medium text-[#374151]">
                  You
                </div>
                {remoteUsers.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#D1D5DB] px-4 py-5 text-center text-sm text-[#6B7280]">
                    Waiting for others to join
                  </div>
                ) : (
                  remoteUsers.map((user) => (
                    <div
                      key={String(user.uid)}
                      className="overflow-hidden rounded-xl bg-[#111827]"
                    >
                      <div
                        id={`remote-video-${user.uid as UID}`}
                        className="aspect-video w-full"
                      />
                      <div className="bg-white px-3 py-2 text-sm font-medium text-[#374151]">
                        Participant {String(user.uid)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="grid grid-cols-3 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={!isJoined}
                  onClick={toggleMic}
                  className="h-12 rounded-xl"
                  title={isMicOn ? "Mute microphone" : "Unmute microphone"}
                >
                  {isMicOn ? <Mic size={20} /> : <MicOff size={20} />}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={!isJoined}
                  onClick={toggleCamera}
                  className="h-12 rounded-xl"
                  title={isCameraOn ? "Turn camera off" : "Turn camera on"}
                >
                  {isCameraOn ? <Video size={20} /> : <VideoOff size={20} />}
                </Button>
                <Button
                  type="button"
                  disabled={!isJoined}
                  onClick={leaveClass}
                  className="h-12 rounded-xl bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                  title="Leave class"
                >
                  <PhoneOff size={20} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
