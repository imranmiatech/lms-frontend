import { baseApi } from '@/redux/hooks/baseApi';
import type {
    ClassMetaResponse,
    ClassOverviewResponse,
    StudentsResponse,
    EnrolledStudentsResponse,
    DeleteStudentResponse,
    LessonsResponse,
    ResourcesResponse,
    AddResourcePayload,
    AddResourceResponse,
    DeleteResourceResponse,
} from "./classTypes";

export const classApi = baseApi.injectEndpoints({
    overrideExisting: false,
    endpoints: (builder) => ({
        getClassMeta: builder.query<ClassMetaResponse, string>({
            query: (courseId) => `/classes/${courseId}/meta`,
            providesTags: (_result, _error, courseId) => [{ type: "Dashboard", id: `meta-${courseId}` }],
        }),

        getClassOverview: builder.query<ClassOverviewResponse, string>({
            query: (courseId) => `/classes/${courseId}/overview`,
            providesTags: (_result, _error, courseId) => [{ type: "Dashboard", id: `overview-${courseId}` }],
        }),

        getClassStudents: builder.query<StudentsResponse, { courseId: string; page?: number; limit?: number; search?: string }>({
            query: ({ courseId, page = 1, limit = 10, search }) => ({
                url: `/classes/${courseId}/students`,
                params: { page, limit, ...(search && { search }) },
            }),
            providesTags: (_result, _error, { courseId }) => [{ type: "Dashboard", id: `students-${courseId}` }],
        }),

        getEnrolledStudents: builder.query<EnrolledStudentsResponse, string>({
            query: (courseId) => `/classes/${courseId}/enrolled-students`,
            providesTags: (_result, _error, courseId) => [{ type: "Dashboard", id: `enrolled-${courseId}` }],
        }),

        deleteEnrolledStudent: builder.mutation<DeleteStudentResponse, { courseId: string; studentId: string }>({
            query: ({ courseId, studentId }) => ({
                url: `/classes/${courseId}/enrolled-students/${studentId}`,
                method: "DELETE",
            }),
            invalidatesTags: (_result, _error, { courseId }) => [
                { type: "Dashboard", id: `enrolled-${courseId}` },
                { type: "Dashboard", id: `students-${courseId}` },
                { type: "Dashboard", id: `meta-${courseId}` },
            ],
        }),

        getClassLessons: builder.query<LessonsResponse, string>({
            query: (courseId) => `/classes/${courseId}/lessons`,
            providesTags: (_result, _error, courseId) => [{ type: "Dashboard", id: `lessons-${courseId}` }],
        }),

        getClassResources: builder.query<ResourcesResponse, string>({
            query: (courseId) => `/classes/${courseId}/resources`,
            providesTags: (_result, _error, courseId) => [{ type: "Dashboard", id: `resources-${courseId}` }],
        }),

        addClassResource: builder.mutation<AddResourceResponse, { courseId: string; payload: FormData | AddResourcePayload }>({
            query: ({ courseId, payload }) => ({
                url: `/classes/${courseId}/resources`,
                method: "POST",
                body: payload,
            }),
            invalidatesTags: (_result, _error, { courseId }) => [{ type: "Dashboard", id: `resources-${courseId}` }],
        }),

        deleteClassResource: builder.mutation<DeleteResourceResponse, { courseId: string; resourceId: string }>({
            query: ({ courseId, resourceId }) => ({
                url: `/classes/${courseId}/resources/${resourceId}`,
                method: "DELETE",
            }),
            invalidatesTags: (_result, _error, { courseId }) => [{ type: "Dashboard", id: `resources-${courseId}` }],
        }),
    }),
});

export const {
    useGetClassMetaQuery,
    useGetClassOverviewQuery,
    useGetClassStudentsQuery,
    useGetEnrolledStudentsQuery,
    useDeleteEnrolledStudentMutation,
    useGetClassLessonsQuery,
    useGetClassResourcesQuery,
    useAddClassResourceMutation,
    useDeleteClassResourceMutation,
} = classApi;