import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import VideoRoom from "@/components/VideoRoom/VideoRoom";
import type { AgoraCredentials } from "@/redux/features/agora/agoraApi";

export default function LiveClassPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as {
    credentials?: AgoraCredentials;
    screenShareCredentials?: AgoraCredentials;
    role?: "student" | "teacher";
  } | null;

  if (!state || !state.credentials) {
    // If no credentials, redirect back to dashboard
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

  const { credentials, screenShareCredentials, role = "student" } = state;

  return (
    <VideoRoom
      appId={credentials.appId}
      channelName={credentials.channelName}
      token={credentials.token}
      uid={credentials.uid}
      role={role}
      onLeave={() => {
        // Go back to the dashboard when leaving
        navigate(role === "student" ? "/student/dashboard" : "/teacher/dashboard");
      }}
      screenShareUid={screenShareCredentials?.uid}
      screenShareToken={screenShareCredentials?.token}
    />
  );
}
