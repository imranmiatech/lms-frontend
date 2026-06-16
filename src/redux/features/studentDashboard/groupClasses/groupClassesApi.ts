import { baseApi } from "@/redux/hooks/baseApi";

export interface StudentGroupClassUpcomingSession {
  id: string;
  curriculumIndex: number;
  title: string;
  date: string;
  startsAt: string;
  time: string;
  dateLabel: string;
  timeLabel: string;
  status: string;
  joinAvailable: boolean;
}

export interface StudentGroupClassResource {
  resourceId: string;
  name: string;
  url: string;
  size: string;
  downloads: number;
  createdAt: string;
}

export interface StudentGroupClass {
  enrollmentId: string;
  courseId: string;
  title: string;
  image: string;
  tutor: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
  enrolledAt: string;
  studentCount: number;
  durationMinutes: number;
  durationLabel: string;
  progress: {
    completedSessions: number;
    totalSessions: number;
    percentage: number;
    label: string;
  };
  upcomingSessions: StudentGroupClassUpcomingSession[];
  resources: StudentGroupClassResource[];
}

export interface StudentGroupClassesResponse {
  success: boolean;
  data: StudentGroupClass[];
}

export const studentGroupClassesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStudentGroupClasses: builder.query<StudentGroupClassesResponse, void>({
      query: () => ({
        url: "/classes/student/group-classes",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetStudentGroupClassesQuery } = studentGroupClassesApi;
