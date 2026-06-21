import { baseApi } from "@/redux/hooks/baseApi";
import {
  AdminGroupClassesResponse,
  GetAdminGroupClassesParams,
  AdminGroupClassDetailResponse,
  GetAdminGroupClassDetailsParams,
  DeleteGroupClassResponse,
  RemoveStudentFromGroupClassResponse,
} from "./adminGroupClassType";

export const adminGroupClassApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGroupClasses: builder.query<AdminGroupClassesResponse, GetAdminGroupClassesParams>({
      query: (params) => ({
        url: "/admindashboard/group-classes",
        method: "GET",
        params,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.classes.map((item) => ({
                type: "GroupClass" as const,
                id: item.courseId || item.id,
              })),
              { type: "GroupClass", id: "LIST" },
            ]
          : [{ type: "GroupClass", id: "LIST" }],
    }),

    getGroupClassDetails: builder.query<
      AdminGroupClassDetailResponse,
      GetAdminGroupClassDetailsParams
    >({
      query: ({ courseId, ...params }) => ({
        url: `/admindashboard/group-classes/${courseId}`,
        method: "GET",
        params,
      }),
      providesTags: (_result, _error, { courseId }) => [
        { type: "GroupClass", id: courseId },
      ],
    }),

    deleteGroupClass: builder.mutation<DeleteGroupClassResponse, string>({
      query: (courseId) => ({
        url: `/admindashboard/group-classes/${courseId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, courseId) => [
        { type: "GroupClass", id: "LIST" },
        { type: "GroupClass", id: courseId },
      ],
    }),

    removeStudentFromGroupClass: builder.mutation<
      RemoveStudentFromGroupClassResponse,
      { courseId: string; studentId: string }
    >({
      query: ({ courseId, studentId }) => ({
        url: `/admindashboard/group-classes/${courseId}/students/${studentId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { courseId }) => [
        { type: "GroupClass", id: courseId },
        { type: "GroupClass", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetGroupClassesQuery,
  useGetGroupClassDetailsQuery,
  useDeleteGroupClassMutation,
  useRemoveStudentFromGroupClassMutation,
} = adminGroupClassApi;
