import { baseApi } from "@/redux/hooks/baseApi";
import type {
    CoursePayload,
    CourseResponse,
    CoursesListResponse,
    DeleteCourseResponse,
    TutorGroupClassesResponse,
    UpdateCurriculumItemPayload,
    UpdateCurriculumItemResponse,
} from "./courseTypes";

export const courseApi = baseApi.injectEndpoints({
    overrideExisting: false,
    endpoints: (builder) => ({
        createCourse: builder.mutation<CourseResponse, FormData | CoursePayload>({
            query: (body) => ({
                url: "/course/create",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Course"],
        }),

        getUpcomingCourses: builder.query<CoursesListResponse, { subject?: string; price?: string; date?: string } | void>({
            query: (filters) => ({
                url: "/course/upcoming",
                method: "GET",
                params: {
                    ...(filters?.subject && { subject: filters.subject }),
                    ...(filters?.price && { price: filters.price }),
                    ...(filters?.date && { date: filters.date }),
                },
            }),
            providesTags: ["Course"],
        }),

        // If this continues to throw 404, check with Backend if the route 
        // is actually "/course/my-courses" or "/course/me"
        getTutorCourses: builder.query<CoursesListResponse, void>({
            query: () => ({
                url: "/course/tutor",
                method: "GET",
            }),
            providesTags: ["Course"],
        }),

        getTutorCourseById: builder.query<CourseResponse, string>({
            query: (courseId) => ({
                url: `/course/${courseId}`,
                method: "GET",
            }),
            providesTags: (_result, _error, courseId) => [
                { type: "Course", id: courseId },
            ],
        }),

        getTutorGroupClasses: builder.query<TutorGroupClassesResponse, { search?: string; status?: string }>({
            query: (filters) => ({
                url: "/classes/tutor/group-classes",
                method: "GET",
                params: {
                    ...(filters?.search && { search: filters.search }),
                    ...(filters?.status && { status: filters.status }),
                },
            }),
            providesTags: ["Course"],
        }),

        updateCourse: builder.mutation<CourseResponse, { id: string; body: FormData | Partial<CoursePayload> }>({
            query: ({ id, body }) => ({
                url: `/course/${id}`,
                method: "PATCH",
                body,
            }),
            invalidatesTags: ["Course"],
        }),

        publishCourse: builder.mutation<CourseResponse, string>({
            query: (id) => ({
                url: `/course/${id}/publish`,
                method: "POST",
            }),
            invalidatesTags: ["Course"],
        }),

        // PATCH /course/{id}/curriculum-items/{curriculumItemId}
        // Updates a single lesson's title/date/time once the course (and
        // its curriculum items) already exist on the backend.
        updateCurriculumItem: builder.mutation<
            UpdateCurriculumItemResponse,
            { courseId: string; curriculumItemId: string; body: UpdateCurriculumItemPayload }
        >({
            query: ({ courseId, curriculumItemId, body }) => ({
                url: `/course/${courseId}/curriculum-items/${curriculumItemId}`,
                method: "PATCH",
                body,
            }),
            invalidatesTags: ["Course"],
        }),

        deleteCourse: builder.mutation<DeleteCourseResponse, string>({
            query: (id) => ({
                url: `/course/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Course"],
        }),

        enrollInCourse: builder.mutation<CourseResponse, string>({
            query: (id) => ({
                url: `/course/${id}/enroll`,
                method: "POST",
            }),
            invalidatesTags: ["Course"],
        }),
    }),
});

export const {
    useCreateCourseMutation,
    useGetUpcomingCoursesQuery,
    useGetTutorCoursesQuery,
    useGetTutorCourseByIdQuery,
    useGetTutorGroupClassesQuery,
    useUpdateCourseMutation,
    usePublishCourseMutation,
    useUpdateCurriculumItemMutation,
    useDeleteCourseMutation,
    useEnrollInCourseMutation,
} = courseApi;