export interface UserProfile {
  id: string;
  avatarUrl: string | null;
  country: string | null;
  city: string | null;
  teachingCategory: string | null;
  yearOfExperience: number | null;
  pricePerHour: number | null;
  applicationStatus: "PENDING" | "APPROVED" | "REJECTED";
  averageRating: number | null;
  totalReviews: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  role: "TUTOR" | "STUDENT";
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  profile: UserProfile | null;
  enrollment?: number;
  enrollmentCount?: number;
  completed?: number;
  completedCount?: number;
  totalSpending?: number;
  totalSpendingLabel?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  from: number;
  to: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  showingLabel?: string;
}

export interface GetTutorsParams {
  status?: string; // e.g. "all", "pending", "approved", "rejected"
  page?: number;
  limit?: number;
  search?: string;
}

export interface GetStudentsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface GetTutorsResponse {
  success: boolean;
  filters?: {
    status: string;
  };
  data: UserAccount[];
  meta?: PaginationMeta;
}

export interface GetStudentsResponse {
  success: boolean;
  data: UserAccount[];
  meta?: PaginationMeta;
}

export interface EducationItem {
  id?: string;
  institution?: string;
  degree?: string;
  fieldOfStudy?: string;
  startYear?: number | string;
  endYear?: number | string;
}

export interface AvailabilityItem {
  id?: string;
  dayOfWeek?: string;
  startTime?: string;
  endTime?: string;
}

export interface TutorProfileDetail {
  id: string;
  userId: string;
  country: string | null;
  city: string | null;
  avatarUrl: string | null;
  bio: string | null;
  yearOfExperience: number | null;
  pricePerHour: number | null;
  languageExpertise: string | null;
  aboutMe: string | null;
  teachingCategory: string | null;
  teachingSkills: string[];
  sessionDuration: number;
  videoUrl: string | null;
  applicationStatus: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  averageRating: number | null;
  totalReviews: number;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isEmailVerified: boolean;
    createdAt: string;
    updatedAt: string;
  };
  education: EducationItem[];
  availability: AvailabilityItem[];
}

export interface GetTutorProfileDetailResponse {
  success: boolean;
  data: TutorProfileDetail;
}

export interface UpdateTutorStatusResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    profile: {
      id: string;
      avatarUrl: string | null;
      country: string | null;
      city: string | null;
      teachingCategory: string | null;
      yearOfExperience: number | null;
      pricePerHour: number | null;
      applicationStatus: "APPROVED" | "REJECTED";
      createdAt: string;
      updatedAt: string;
    };
  };
}
