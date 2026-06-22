import { baseApi } from "@/redux/hooks/baseApi";
import type {
    GetStudentsResponse,
    GetStudentsParams,
    DeleteStudentResponse,
    GetUserDetailResponse,
} from "./studentTypes";

export const studentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // GET /users/tutor/students?page=1&limit=10&type=all&search=
        getTutorStudents: builder.query<GetStudentsResponse, GetStudentsParams>({
            query: ({ page = 1, limit = 10, type = "all", search }) => ({
                url: "/users/tutor/students",
                method: "GET",
                params: {
                    page,
                    limit,
                    type,
                    ...(search && search.trim() ? { search: search.trim() } : {}),
                },
            }),
            providesTags: (result) =>
                result?.data
                    ? [
                        ...result.data.map(({ studentId }) => ({
                            type: "User" as const,
                            id: studentId,
                        })),
                        { type: "User" as const, id: "STUDENT_LIST" },
                    ]
                    : [{ type: "User" as const, id: "STUDENT_LIST" }],
        }),

        // DELETE /users/tutor/students/{studentId}
        deleteStudent: builder.mutation<DeleteStudentResponse, string>({
            query: (studentId) => ({
                url: `/users/tutor/students/${studentId}`,
                method: "DELETE",
            }),
            invalidatesTags: (_result, _error, studentId) => [
                { type: "User" as const, id: studentId },
                { type: "User" as const, id: "STUDENT_LIST" },
            ],
        }),

        // GET /users/{id}  — used for the message/view action on a student row
        getUserById: builder.query<GetUserDetailResponse, string>({
            query: (id) => `/users/${id}`,
            providesTags: (_result, _error, id) => [
                { type: "User" as const, id },
            ],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetTutorStudentsQuery,
    useDeleteStudentMutation,
    useGetUserByIdQuery,
} = studentApi;