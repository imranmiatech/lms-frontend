import { baseApi } from "@/redux/hooks/baseApi";

export interface StudentLesson {
  id: string;
  courseId: string;
  curriculumIndex: number;
  title: string;
  courseTitle: string;
  image: string;
  lessonType: "Private" | "Group";
  tutor: {
    id: string;
    name: string;
    avatarUrl: string | null;
    profileId: string;
    bio: string | null;
    yearOfExperience: number | null;
    averageRating: number | null;
    totalReviews: number;
  };
  startsAt: string;
  endsAt: string;
  dateLabel: string;
  timeLabel: string;
  durationMinutes: number;
  status: string;
  joinAvailable: boolean;
  canReview: boolean;
  review: any | null;
}

export interface StudentLessonsResponse {
  success: boolean;
  data: {
    tabs: {
      upcoming: number;
      completed: number;
      cancelled: number;
    };
    lessons: StudentLesson[];
  };
}

export const studentLessonApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStudentLessons: builder.query<StudentLessonsResponse, { status: string }>({
      query: ({ status }) => ({
        url: "/student-lessons",
        method: "GET",
        params: { status },
      }),
      providesTags: ["StudentLessons"],
    }),
    submitReview: builder.mutation<
      any,
      { lessonId: string; data: { rating: number; comment: string } }
    >({
      query: ({ lessonId, data }) => ({
        url: `/student-lessons/${lessonId}/review`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["StudentLessons"],
    }),
  }),
});

export const { useGetStudentLessonsQuery, useSubmitReviewMutation } = studentLessonApi;
