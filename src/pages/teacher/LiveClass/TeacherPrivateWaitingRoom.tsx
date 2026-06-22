import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Camera, Mic, VideoOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useGetTeacherPrivateJoinPreviewQuery,
  useJoinTeacherPrivateLessonMutation,
} from "@/redux/features/agora/agoraApi";

export default function TeacherPrivateWaitingRoom() {
  const { paymentId } = useParams<{ paymentId: string }>();
  const navigate = useNavigate();

  const { data: previewRes, isLoading: isPreviewLoading } =
    useGetTeacherPrivateJoinPreviewQuery(paymentId!, { skip: !paymentId });

  const [joinLesson, { isLoading: isJoining }] = useJoinTeacherPrivateLessonMutation();

  const [hasCamera, setHasCamera] = useState(false);
  const [hasMic, setHasMic] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Device checks via standard browser API for the preview
  useEffect(() => {
    let mounted = true;

    const setupPreview = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (mounted) {
          setHasCamera(stream.getVideoTracks().length > 0);
          setHasMic(stream.getAudioTracks().length > 0);
          streamRef.current = stream;

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } else {
          // If unmounted before stream resolves, stop it immediately
          stream.getTracks().forEach((track) => track.stop());
        }
      } catch (err) {
        console.warn("Failed to get media devices for preview", err);
        if (mounted) {
          setHasCamera(false);
          setHasMic(false);
        }
      }
    };

    setupPreview();

    return () => {
      mounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleJoin = async () => {
    if (!paymentId) return;

    try {
      // Stop the preview stream before navigating so Agora can use the devices
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      const res = await joinLesson(paymentId).unwrap();

      if (res.success && res.data.agora) {
        navigate("/live-class", {
          state: {
            agoraCredentials: res.data.agora,
            screenShareCredentials: res.data.screenShare, 
            role: "teacher",
            lessonDetails: {
              title: "Private Lesson",
              mentor: "You (Teacher)",
              student: lessonInfo?.student?.name || "Student",
            },
            roomContext: {
              roomType: "PRIVATE",
              paymentId,
            },
          },
        });
      } else {
        toast.error("Failed to retrieve join credentials.");
      }
    } catch (err) {
      console.error("Failed to go live:", err);
      toast.error("Could not start the private lesson. Please try again.");
    }
  };

  if (isPreviewLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] bg-[#F5F9FA]">
        <Loader2 className="w-10 h-10 animate-spin text-[#F97316] mb-4" />
        <p className="text-gray-500 font-medium">Preparing waiting room...</p>
      </div>
    );
  }

  const lessonInfo = previewRes?.data?.lesson;

  return (
    <div className="min-h-[calc(100vh-100px)] bg-[#F5F9FA] py-10 px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white rounded-[24px] shadow-sm border border-gray-100 p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ready to go live?</h1>
          <p className="text-gray-500">
            Check your camera and microphone before starting the private lesson with {lessonInfo?.student?.name || "your student"}.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_350px] gap-8">
          {/* Video Preview */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden aspect-video relative flex items-center justify-center shadow-inner">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {!hasCamera && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 text-gray-400 gap-3">
                <VideoOff size={40} />
                <p>Camera not detected or permission denied</p>
              </div>
            )}
            
            {/* Minimal overlays for testing */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white text-sm font-medium">
                Preview Mode
              </div>
            </div>
          </div>

          {/* Controls & Info */}
          <div className="flex flex-col gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Device Status</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className={`p-2 rounded-full ${hasCamera ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    <Camera size={20} />
                  </div>
                  <span className="font-medium">{hasCamera ? "Camera Ready" : "Camera Error"}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className={`p-2 rounded-full ${hasMic ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    <Mic size={20} />
                  </div>
                  <span className="font-medium">{hasMic ? "Microphone Ready" : "Microphone Error"}</span>
                </div>
              </div>
            </div>

            {lessonInfo && (
              <div className="bg-[#FFF8F1] p-6 rounded-2xl border border-orange-100">
                <h3 className="font-semibold text-[#F97316] mb-2">Lesson Details</h3>
                <p className="text-sm text-gray-800 font-medium mb-1">
                  Student: {lessonInfo.student?.name || "Student"}
                </p>
                <p className="text-sm text-gray-800 font-medium mb-1">
                  Duration: {lessonInfo.duration?.label || "60 min"}
                </p>
                <p className="text-sm text-gray-800 font-medium">
                  Date: {new Date(lessonInfo.dateTime?.startsAt || new Date()).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
            )}

            <div className="mt-auto pt-4">
              <Button
                onClick={handleJoin}
                disabled={isJoining || !previewRes?.data}
                className="w-full py-6 rounded-xl text-lg font-semibold bg-[#F97316] hover:bg-[#ea6c0c] text-white shadow-lg shadow-orange-200"
              >
                {isJoining ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  "Go Live Now"
                )}
              </Button>
              <Button
                variant="ghost"
                className="w-full mt-3 text-gray-500 hover:text-gray-900"
                onClick={() => navigate("/teacher/private-lessons")}
              >
                Cancel and return
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
