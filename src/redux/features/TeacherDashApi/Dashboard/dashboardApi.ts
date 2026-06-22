// redux/features/TeacherDashApi/Dashboard/dashboardApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import type {
    ApiResponse,
    TutorHomeDashboard,
    WelcomeData,
    CardsData,
    UpcomingLesson,
    WeeklyLesson,
    RevenueOverview,
    RecentActivity,
} from "./dashboardTypes";

export const dashboardApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Combined endpoint — fetches everything at once (if backend supports it)
        getTutorHome: builder.query<TutorHomeDashboard, void>({
            query: () => "/dashboard/tutor/home",
            transformResponse: (response: ApiResponse<TutorHomeDashboard>) =>
                response.data,
            providesTags: ["Dashboard" as const],
        }),

        // Cards: today's lessons, weekly revenue, active courses, total students
        getTutorCards: builder.query<CardsData, void>({
            query: () => "/dashboard/tutor/cards",
            transformResponse: (response: ApiResponse<CardsData>) => response.data,
            providesTags: ["Dashboard" as const],
        }),

        // Upcoming lessons list
        getTutorUpcomingLessons: builder.query<UpcomingLesson[], void>({
            query: () => "/dashboard/tutor/upcoming-lessons",
            transformResponse: (response: ApiResponse<UpcomingLesson[]>) =>
                response.data,
            providesTags: ["Dashboard" as const],
        }),

        // Weekly lessons by day (Mon–Sun)
        getTutorWeeklyLessons: builder.query<WeeklyLesson[], void>({
            query: () => "/dashboard/tutor/weekly-lessons",
            transformResponse: (response: ApiResponse<WeeklyLesson[]>) =>
                response.data,
            providesTags: ["Dashboard" as const],
        }),

        // Revenue overview with period + monthly data
        getTutorRevenueOverview: builder.query<RevenueOverview, void>({
            query: () => "/dashboard/tutor/revenue-overview",
            transformResponse: (response: ApiResponse<RevenueOverview>) =>
                response.data,
            providesTags: ["Dashboard" as const],
        }),

        // Recent activity feed
        getTutorRecentActivity: builder.query<RecentActivity[], void>({
            query: () => "/dashboard/tutor/recent-activity",
            transformResponse: (response: ApiResponse<RecentActivity[]>) =>
                response.data,
            providesTags: ["Dashboard" as const],
        }),

        // Welcome / profile info
        getTutorWelcome: builder.query<WelcomeData, void>({
            query: () => "/dashboard/tutor/welcome",
            transformResponse: (response: ApiResponse<WelcomeData>) => response.data,
            providesTags: ["Dashboard" as const],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetTutorHomeQuery,
    useGetTutorCardsQuery,
    useGetTutorUpcomingLessonsQuery,
    useGetTutorWeeklyLessonsQuery,
    useGetTutorRevenueOverviewQuery,
    useGetTutorRecentActivityQuery,
    useGetTutorWelcomeQuery,
} = dashboardApi;