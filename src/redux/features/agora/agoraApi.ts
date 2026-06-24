import { baseApi } from "@/redux/hooks/baseApi";

// ─── Types from HEAD ───────────────────────────────────────────────────────
export interface AgoraCredentials {
  appId: string;
  channelName: string;
  uid: number;
  token: string;
  expireAt: number;
  expireSeconds: number;
}

export interface JoinStudentLessonResponse {
  success: boolean;
  data: {
    lesson: any; // Details about the lesson
    agora: AgoraCredentials;
    screenShare?: AgoraCredentials;
  };
}

export interface DeviceCheck {
  type: string;
  label: string;
  required: boolean;
}

export interface JoinTeacherPreviewResponse {
  success: boolean;
  data: {
    lesson: any;
    deviceChecks: DeviceCheck[];
    agora: {
      appId: string;
      tokenExpireSeconds: number;
      channelName: string;
    };
  };
}

export interface JoinTeacherLessonResponse {
  success: boolean;
  data: {
    lesson: any;
    agora: AgoraCredentials;
    screenShare: AgoraCredentials;
  };
}

export interface JoinPrivatePreviewResponse {
  success: boolean;
  data: {
    lesson: any;
    deviceChecks: DeviceCheck[];
    agora: {
      appId: string;
      tokenExpireSeconds: number;
      channelName: string;
    };
  };
}

export interface JoinPrivateLessonResponse {
  success: boolean;
  data: {
    lesson: any;
    agora: AgoraCredentials;
    screenShare: AgoraCredentials;
  };
}

// ─── Types from main ────────────────────────────────────────────────────────
export interface AgoraConfigResponse {
  success?: boolean;
  data?: {
    appId?: string;
  };
  appId?: string;
}

export interface AgoraRtcTokenRequest {
  channelName: string;
  uid: number;
  role: "publisher" | "subscriber";
  expireSeconds?: number;
}

export interface AgoraRtcTokenResponse {
  success?: boolean;
  data?: {
    token?: string;
    uid?: number;
    channelName?: string;
  };
  token?: string;
  uid?: number;
  channelName?: string;
}

export const getAgoraAppId = (response?: AgoraConfigResponse) =>
  response?.data?.appId || response?.appId || "";

export const getAgoraRtcToken = (response?: AgoraRtcTokenResponse) =>
  response?.data?.token || response?.token || "";

// ─── API definition ─────────────────────────────────────────────────────────
export const agoraApi = baseApi.injectEndpoints({
  overrideExisting: false,
  endpoints: (builder) => ({
    // Student Endpoints
    joinStudentLesson: builder.mutation<JoinStudentLessonResponse, string>({
      query: (lessonId) => ({
        url: `/student-lessons/${lessonId}/join`,
        method: "POST",
      }),
    }),
    getStudentPrivateJoinPreview: builder.query<JoinPrivatePreviewResponse, string>({
      query: (paymentId) => ({
        url: `/payment/student/private-lessons/${paymentId}/join-preview`,
        method: "GET",
      }),
    }),
    joinStudentPrivateLesson: builder.mutation<JoinPrivateLessonResponse, string>({
      query: (paymentId) => ({
        url: `/payment/student/private-lessons/${paymentId}/join`,
        method: "POST",
      }),
    }),

    // Teacher Private Lessons
    getTeacherPrivateJoinPreview: builder.query<JoinPrivatePreviewResponse, string>({
      query: (paymentId) => ({
        url: `/payment/tutor/private-lessons/${paymentId}/join-preview`,
        method: "GET",
      }),
    }),
    joinTeacherPrivateLesson: builder.mutation<JoinPrivateLessonResponse, string>({
      query: (paymentId) => ({
        url: `/payment/tutor/private-lessons/${paymentId}/join`,
        method: "POST",
      }),
    }),

    // Teacher Endpoints
    getTeacherJoinPreview: builder.query<
      JoinTeacherPreviewResponse,
      { courseId: string; curriculumIndex: string | number }
    >({
      query: ({ courseId, curriculumIndex }) => ({
        url: `/classes/${courseId}/lessons/${curriculumIndex}/join-preview`,
        method: "GET",
      }),
    }),

    joinTeacherLesson: builder.mutation<
      JoinTeacherLessonResponse,
      { courseId: string; curriculumIndex: string | number }
    >({
      query: ({ courseId, curriculumIndex }) => ({
        url: `/classes/${courseId}/lessons/${curriculumIndex}/join`,
        method: "POST",
      }),
    }),

    // Main Branch Endpoints
    getAgoraConfig: builder.query<AgoraConfigResponse, void>({
      query: () => "/agora/config",
    }),
    createAgoraRtcToken: builder.mutation<
      AgoraRtcTokenResponse,
      AgoraRtcTokenRequest
    >({
      query: (body) => ({
        url: "/agora/rtc-token",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useJoinStudentLessonMutation,
  useGetStudentPrivateJoinPreviewQuery,
  useJoinStudentPrivateLessonMutation,
  useGetTeacherPrivateJoinPreviewQuery,
  useJoinTeacherPrivateLessonMutation,
  useGetTeacherJoinPreviewQuery,
  useJoinTeacherLessonMutation,
  useGetAgoraConfigQuery,
  useCreateAgoraRtcTokenMutation,
} = agoraApi;
