import { baseApi } from "@/redux/hooks/baseApi";

export interface StudentDashboardOverviewResponse {
  success: boolean;
  data: {
    welcome: {
      name: string;
      message: string;
    };
    cards: {
      totalLessons: number;
      activeCourses: number;
      learnedHours: number;
    };
    meta: {
      studentId: string;
      image: string | null;
      completedLessons: number;
      learnedMinutes: number;
      thisWeekLearnedHours: number;
    };
  };
}

export interface StudentDashboardNextLessonResponse {
  success: boolean;
  data: {
    id: string;
    courseId: string;
    curriculumIndex?: number;
    courseTitle: string;
    title: string;
    image: string;
    tutor: {
      id: string;
      name: string;
      email: string;
      image: string;
    };
    date: string;
    time: string;
    duration: {
      minutes: number;
      label: string;
    };
    status: string;
    canJoin: boolean;
  } | null;
}

export interface TodayScheduleItem {
  id: string;
  courseId: string;
  title: string;
  courseTitle: string;
  tutorName: string;
  time: string;
  status: string;
}

export interface StudentDashboardTodayScheduleResponse {
  success: boolean;
  data: TodayScheduleItem[];
}

export interface LearningProgressItem {
  courseId: string;
  courseTitle: string;
  completedLessons: number;
  totalLessons: number;
  percentage: number;
  isCompleted: boolean;
}

export interface StudentDashboardLearningProgressResponse {
  success: boolean;
  data: LearningProgressItem[];
}

export interface RecentActivityItem {
  id: string;
  type: string;
  title: string;
  description: string;
  createdAt: string;
  targetUrl: string | null;
  timeAgo: string;
}

export interface StudentDashboardRecentActivityResponse {
  success: boolean;
  data: RecentActivityItem[];
}

export interface StudentCalendarSession {
  id: string;
  courseId: string;
  curriculumIndex: number;
  title: string;
  lessonTitle: string;
  tutorName: string;
  tutorAvatarUrl: string | null;
  date: string;
  startsAt: string;
  timeLabel: string;
  status: string;
  joinAvailable: boolean;
}

export const studentDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStudentDashboardOverview: builder.query<StudentDashboardOverviewResponse, void>({
      query: () => "/dashboard/student/overview",
    }),
    getStudentDashboardNextLesson: builder.query<StudentDashboardNextLessonResponse, void>({
      query: () => "/dashboard/student/next-lesson",
    }),
    getStudentDashboardTodaySchedule: builder.query<StudentDashboardTodayScheduleResponse, void>({
      query: () => "/dashboard/student/today-schedule",
    }),
    getStudentDashboardLearningProgress: builder.query<StudentDashboardLearningProgressResponse, void>({
      query: () => "/dashboard/student/learning-progress",
    }),
    getStudentDashboardRecentActivity: builder.query<StudentDashboardRecentActivityResponse, void>({
      query: () => "/dashboard/student/recent-activity",
    }),
  }),
});

export const {
  useGetStudentDashboardOverviewQuery,
  useGetStudentDashboardNextLessonQuery,
  useGetStudentDashboardTodayScheduleQuery,
  useGetStudentDashboardLearningProgressQuery,
  useGetStudentDashboardRecentActivityQuery,
} = studentDashboardApi;
