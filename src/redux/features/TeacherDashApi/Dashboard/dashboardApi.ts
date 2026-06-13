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
        // Single combined endpoint — fetches everything at once
        getTutorHome: builder.query<TutorHomeDashboard, void>({
            query: () => "/dashboard/tutor/home",
            transformResponse: (response: ApiResponse<TutorHomeDashboard>) =>
                response.data,
            providesTags: ['Dashboard' as const],
        }),

        // Individual endpoints for granular refetching
        getTutorWelcome: builder.query<WelcomeData, void>({
            query: () => "/dashboard/tutor/welcome",
            transformResponse: (response: ApiResponse<WelcomeData>) => response.data,
            providesTags: ['Dashboard' as const],
        }),

        getTutorCards: builder.query<CardsData, void>({
            query: () => "/dashboard/tutor/cards",
            transformResponse: (response: ApiResponse<CardsData>) => response.data,
            providesTags: ['Dashboard' as const],
        }),

        getTutorUpcomingLessons: builder.query<UpcomingLesson[], void>({
            query: () => "/dashboard/tutor/upcoming-lessons",
            transformResponse: (response: ApiResponse<UpcomingLesson[]>) =>
                response.data,
            providesTags: ['Dashboard' as const],
        }),

        getTutorWeeklyLessons: builder.query<WeeklyLesson[], void>({
            query: () => "/dashboard/tutor/weekly-lessons",
            transformResponse: (response: ApiResponse<WeeklyLesson[]>) =>
                response.data,
            providesTags: ['Dashboard' as const],
        }),

        getTutorRevenueOverview: builder.query<RevenueOverview, void>({
            query: () => "/dashboard/tutor/revenue-overview",
            transformResponse: (response: ApiResponse<RevenueOverview>) =>
                response.data,
            providesTags: ['Dashboard' as const],
        }),

        getTutorRecentActivity: builder.query<RecentActivity[], void>({
            query: () => "/dashboard/tutor/recent-activity",
            transformResponse: (response: ApiResponse<RecentActivity[]>) =>
                response.data,
            providesTags: ['Dashboard' as const],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetTutorHomeQuery,
    useGetTutorWelcomeQuery,
    useGetTutorCardsQuery,
    useGetTutorUpcomingLessonsQuery,
    useGetTutorWeeklyLessonsQuery,
    useGetTutorRevenueOverviewQuery,
    useGetTutorRecentActivityQuery,
} = dashboardApi;