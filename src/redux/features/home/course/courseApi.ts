// src/redux/features/course/courseApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  UpcomingCoursesResponse,
  AllCoursesResponse,
  SingleCourseResponse,
  EnrollResponse,
  EnrollRequest,
} from "./courseTypes";

export const courseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get upcoming courses
    getUpcomingCourses: builder.query<UpcomingCoursesResponse, void>({
      query: () => ({
        url: "/course/upcoming",
        method: "GET",
      }),
      providesTags: ["Course"],
    }),

    // Get all courses
    getAllCourses: builder.query<AllCoursesResponse, void>({
      query: () => ({
        url: "/course/all",
        method: "GET",
      }),
      providesTags: ["Course"],
    }),

    // Get single course by ID
    getCourseById: builder.query<SingleCourseResponse, string>({
      query: (courseId) => ({
        url: `/course/${courseId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, courseId) => [
        { type: "Course", id: courseId },
      ],
    }),

    // Enroll in a course
    enrollInCourse: builder.mutation<EnrollResponse, EnrollRequest>({
      query: ({ courseId }) => ({
        url: `/course/${courseId}/enroll`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, { courseId }) => [
        { type: "Course", id: courseId },
        "Course",
      ],
    }),
  }),
});

export const {
  useGetUpcomingCoursesQuery,
  useGetAllCoursesQuery,
  useGetCourseByIdQuery,
  useEnrollInCourseMutation,
} = courseApi;
