import { baseApi } from "@/redux/hooks/baseApi";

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
  }),
});

export const {
  useJoinStudentLessonMutation,
  useGetTeacherJoinPreviewQuery,
  useJoinTeacherLessonMutation,
} = agoraApi;
