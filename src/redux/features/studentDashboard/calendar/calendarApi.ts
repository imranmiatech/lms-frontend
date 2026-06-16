import { baseApi } from "@/redux/hooks/baseApi";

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

export interface StudentCalendarEvent {
  id: string;
  type: string;
  title: string;
  courseTitle: string;
  courseId: string;
  curriculumIndex: number;
  tutor: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
  date: string;
  startsAt: string;
  endsAt: string;
  startTime: string;
  endTime: string;
  timezone: string;
  durationMinutes: number;
  durationHours: number;
  status: string;
  cancellationReason: string | null;
  joinAvailable: boolean;
}

export interface StudentCalendarResponse {
  success: boolean;
  data: {
    month: string;
    year: number;
    monthNumber: number;
    timezone: string;
    summary: {
      thisWeek: {
        lessonsScheduled: number;
        label: string;
      };
      thisMonth: {
        lessonsScheduled: number;
        label: string;
      };
      totalHours: {
        hours: number;
        label: string;
      };
      nextLesson: {
        id: string;
        courseId: string;
        title: string;
        lessonTitle: string;
        tutorName: string;
        startsAt: string;
        time: string;
        date: string;
        label: string;
      } | null;
    };
    events: StudentCalendarEvent[];
    upcomingSessions: StudentCalendarSession[];
  };
}

export const studentCalendarApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStudentCalendar: builder.query<StudentCalendarResponse, void>({
      query: () => ({
        url: "/calendar/student",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetStudentCalendarQuery } = studentCalendarApi;
