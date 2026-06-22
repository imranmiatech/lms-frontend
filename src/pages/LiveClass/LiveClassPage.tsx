
import { useLocation, useNavigate } from "react-router-dom";
import VideoClassRoom from "@/components/VideoRoom/VideoClassRoom";
import type { AgoraCredentials } from "@/redux/features/agora/agoraApi";

interface LiveClassState {
  agoraCredentials?: AgoraCredentials;
  screenShareCredentials?: AgoraCredentials;
  role?: "student" | "teacher";
  lessonDetails?: {
    title: string;
    mentor: string;
    student?: string;
  };
  roomContext?: {
    roomType: "GROUP" | "PRIVATE";
    courseId?: string;
    curriculumIndex?: number;
    paymentId?: string;
  };
}

export default function LiveClassPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as LiveClassState | null;

  if (!state || !state.agoraCredentials) {
    // If no credentials, redirect back
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
        <h1 className="text-2xl font-bold mb-4">No Class Credentials Found</h1>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-[#13322B] hover:bg-[#0e2520] rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  const { agoraCredentials, screenShareCredentials, role = "student", lessonDetails, roomContext } = state;

  return (
    <VideoClassRoom
      agoraCredentials={agoraCredentials}
      screenShareCredentials={screenShareCredentials}
      role={role}
      lessonTitle={lessonDetails?.title}
      mentorName={lessonDetails?.mentor}
      studentName={lessonDetails?.student}
      roomContext={roomContext}
      onLeave={() => {
        // Go back to the respective dashboard when leaving
        navigate(role === "student" ? "/student/my-lesson" : "/teacher/dashboard");
      }}
    />
  );
}
