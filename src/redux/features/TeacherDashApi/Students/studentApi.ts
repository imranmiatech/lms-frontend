// redux/features/students/studentApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import type {
    GetStudentsResponse,
    GetStudentsParams,
    GetStudentDetailResponse,
    DeleteStudentResponse,
} from "./studentTypes";

export const studentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // GET /users/tutor/students?page=1&limit=10&type=all&search=
        getStudents: builder.query<GetStudentsResponse, GetStudentsParams>({
            query: ({ page = 1, limit = 10, type = "all", search }) => {
                const params = new URLSearchParams({
                    page: String(page),
                    limit: String(limit),
                    type,
                });
                if (search && search.trim()) {
                    params.append("search", search.trim());
                }
                return `/users/tutor/students?${params.toString()}`;
            },
            providesTags: (result) =>
                result?.data
                    ? [
                        ...result.data.map(({ studentId }) => ({
                            type: "User" as const,
                            id: studentId,
                        })),
                        { type: "User", id: "LIST" },
                    ]
                    : [{ type: "User", id: "LIST" }],
        }),

        // GET /users/tutor/students/{studentId}
        getStudentById: builder.query<GetStudentDetailResponse, string>({
            query: (studentId) => `/users/tutor/students/${studentId}`,
            providesTags: (_result, _error, studentId) => [
                { type: "User", id: studentId },
            ],
        }),

        // DELETE /users/tutor/students/{studentId}
        deleteStudent: builder.mutation<DeleteStudentResponse, string>({
            query: (studentId) => ({
                url: `/users/tutor/students/${studentId}`,
                method: "DELETE",
            }),
            invalidatesTags: (_result, _error, studentId) => [
                { type: "User", id: studentId },
                { type: "User", id: "LIST" },
            ],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetStudentsQuery,
    useGetStudentByIdQuery,
    useDeleteStudentMutation,
} = studentApi;