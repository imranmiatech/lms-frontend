import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetTutorsResponse,
  GetStudentsResponse,
  GetTutorsParams,
  GetStudentsParams,
  GetTutorProfileDetailResponse,
  UpdateTutorStatusResponse,
} from "./adminStudentTeacherType";

export const adminStudentTeacherApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTutorsAdmin: builder.query<GetTutorsResponse, GetTutorsParams | void>({
      query: (params) => ({
        url: "/admindashboard/tutors",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: "Tutors" as const, id })),
              { type: "Tutors", id: "LIST" },
            ]
          : [{ type: "Tutors", id: "LIST" }],
    }),

    getStudents: builder.query<GetStudentsResponse, GetStudentsParams | void>({
      query: (params) => ({
        url: "/admindashboard/students",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: "Tutors" as const, id })),
              { type: "Tutors", id: "STUDENT_LIST" },
            ]
          : [{ type: "Tutors", id: "STUDENT_LIST" }],
    }),

    getTutorProfileDetail: builder.query<GetTutorProfileDetailResponse, string>({
      query: (profileId) => ({
        url: `/admindashboard/profiles/${profileId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, profileId) => [
        { type: "Tutors", id: profileId },
      ],
    }),

    approveTutor: builder.mutation<UpdateTutorStatusResponse, string>({
      query: (profileId) => ({
        url: `/admindashboard/tutor-profiles/${profileId}/approve`,
        method: "PATCH",
      }),
      invalidatesTags: (_result, _error, profileId) => [
        { type: "Tutors", id: "LIST" },
        { type: "Tutors", id: profileId },
      ],
    }),

    rejectTutor: builder.mutation<UpdateTutorStatusResponse, string>({
      query: (profileId) => ({
        url: `/admindashboard/tutor-profiles/${profileId}/reject`,
        method: "PATCH",
      }),
      invalidatesTags: (_result, _error, profileId) => [
        { type: "Tutors", id: "LIST" },
        { type: "Tutors", id: profileId },
      ],
    }),

    deleteUser: builder.mutation<{ success: boolean; message: string; data: any }, string>({
      query: (userId) => ({
        url: `/admindashboard/users/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: () => [
        { type: "Tutors", id: "LIST" },
        { type: "Tutors", id: "STUDENT_LIST" },
      ],
    }),
  }),
});

export const {
  useGetTutorsAdminQuery,
  useGetStudentsQuery,
  useGetTutorProfileDetailQuery,
  useApproveTutorMutation,
  useRejectTutorMutation,
  useDeleteUserMutation,
} = adminStudentTeacherApi;
