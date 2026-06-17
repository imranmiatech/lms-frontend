// src/redux/features/course/courseTypes.ts

export interface TutorProfile {
  avatarUrl: string;
  averageRating: number;
  totalReviews: number;
  teachingCategory: string;
  completedCoursesCount: number;
}

export interface Tutor {
  id: string;
  fullName: string;
  email: string;
  role: string;
  profile: TutorProfile;
}

export interface Course {
  id: string;
  tutorId: string;
  title: string;
  category: string;
  description: string;
  extraInfos: string[];
  topics: string[];
  requirement: string;
  image: string;
  curriculums: string[];
  startDate: string;
  time: string;
  timeZone: string;
  classDuration: number;
  language: string;
  courseDuration: number;
  pricePerStudent: number;
  minStudent: number;
  maxStudent: number;
  enrollmentDeadline: string;
  createdAt: string;
  updatedAt: string;
  tutor: Tutor;
  enrolledStudentCount?: number;
  enrollmentPercentage?: number;
}

export interface CourseFilters {
  subject: string;
  price: string;
  date: string;
}

export interface UpcomingCoursesResponse {
  success: boolean;
  filters: CourseFilters;
  data: Course[];
}

export interface AllCoursesResponse {
  success: boolean;
  data: Course[];
}

export interface SingleCourseResponse {
  success: boolean;
  data: Course;
}

export interface EnrollResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    courseId: string;
    studentId: string;
    createdAt: string;
    enrolledStudentCount: number;
    maxStudent: number;
    enrollmentPercentage: number;
  };
}

export interface EnrollRequest {
  courseId: string;
}

// UI Specific Types (for frontend display)
export interface UICourse extends Course {
  instructor: string;
  rating: number;
  starts: string;
  duration: string;
  durationWeeks: number;
  enrolled: number;
  capacity: number;
  price: number;
  timeSlot?: string;
  durationMin?: string;
  schedule?: string;
  features?: string[];
  imageUrl?: string;
}

export type SubjectFilter =
  | "All"
  | "Programming"
  | "Languages"
  | "Mathematics"
  | "Music"
  | "Science"
  | "Business"
  | "Design"
  | "Writing";
export type SortOption =
  | "starting-soon"
  | "this-week"
  | "this-month"
  | "all-upcoming";

export interface CreateCheckoutSessionResponse {
  success: boolean;
  message: string;
  data: {
    payment: any;
    sessionId: string;
    url: string;
  };
}

