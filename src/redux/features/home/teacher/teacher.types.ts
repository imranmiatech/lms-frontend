// src/redux/features/home/teacher/teacher.types.ts

export interface TeacherProfile {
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
  completedCoursesCount: number;
}

export interface Teacher {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
  isEmailVerified: boolean;
  role: string;
  updatedAt: string;
  profile: TeacherProfile;
}

export interface TutorsApiResponse {
  success: boolean;
  filters: {
    subject: string;
    price: string;
  };
  data: Teacher[];
}

export interface GetTutorsQueryParams {
  page?: number;
  limit?: number;
  subject?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export interface EducationItem {
  id: string;
  profileId: string;
  institution: string;
  country: string;
  city: string;
  degree: string;
  passingYear: number;
  createdAt: string;
  updatedAt: string;
}

export interface AvailabilityItem {
  id: string;
  profileId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  timezone: string;
  createdAt: string;
  updatedAt: string;
  date?: string;
  dateLabel?: string;
  startsAt?: string;
  endsAt?: string;
}

export interface TeacherDetailsResponse {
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
  completedCoursesCount: number;
  education?: EducationItem[];
  availability?: AvailabilityItem[];
  privateBookingAvailability?: PrivateBookingAvailability;
  user?: {
    id: string;
    email: string;
    fullName: string;
    role: string;
  };
}

export interface BookedSlot {
  id?: string;
  availabilityId?: string;
  startsAt?: string;
  endsAt?: string;
  date?: string;
  startTime?: string;
}

export interface PrivateBookingFreeSlot {
  startsAt: string;
  endsAt: string;
}

export interface PrivateBookingAvailability {
  date: string | null;
  bookedSlots: BookedSlot[];
  nextAvailable?: any;
  availabilityForDate?: {
    windows?: {
      freeSlots?: PrivateBookingFreeSlot[];
    }[];
  };
}

export interface CreateCheckoutSessionRequest {
  tutorId: string;
  sessionCount?: number;
  scheduledDate: string;
  scheduledTime: string;
  availabilityId?: string;
  startsAt?: string;
  endsAt?: string;
  durationMinutes?: number;
}

export interface CreateCheckoutSessionResponse {
  success: boolean;
  message: string;
  data: {
    payment: any;
    sessionId: string;
    url: string;
  };
}


// // src/types/teacher.types.ts

// export interface TeacherProfile {
//   id: string;
//   userId: string;
//   country: string | null;
//   city: string | null;
//   avatarUrl: string | null;
//   bio: string | null;
//   yearOfExperience: number | null;
//   pricePerHour: number | null;
//   languageExpertise: string | null;
//   aboutMe: string | null;
//   teachingCategory: string | null;
//   teachingSkills: string[];
//   sessionDuration: number;
//   videoUrl: string | null;
//   applicationStatus: "PENDING" | "APPROVED" | "REJECTED";
//   createdAt: string;
//   updatedAt: string;
//   averageRating: number | null;
//   totalReviews: number;
//   completedCoursesCount: number;
// }

// export interface Teacher {
//   id: string;
//   fullName: string;
//   email: string;
//   createdAt: string;
//   isEmailVerified: boolean;
//   role: string;
//   updatedAt: string;
//   profile: TeacherProfile;
// }

// export interface TutorsApiResponse {
//   success: boolean;
//   filters: {
//     subject: string;
//     price: string;
//   };
//   data: Teacher[];
// }

// export interface GetTutorsQueryParams {
//   page?: number;
//   limit?: number;
//   subject?: string;
//   minPrice?: number;
//   maxPrice?: number;
//   search?: string;
// }

// export interface TeacherDetailsResponse {
//   id: string;
//   fullName: string;
//   email: string;
//   createdAt: string;
//   isEmailVerified: boolean;
//   role: string;
//   updatedAt: string;
//   profile: TeacherProfile;
// }

// export interface CreateCheckoutSessionRequest {
//   tutorId: string;
//   sessionCount: number;
// }

// export interface CreateCheckoutSessionResponse {
//   success: boolean;
//   message: string;
//   data: {
//     payment: any;
//     sessionId: string;
//     url: string;
//   };
// }

