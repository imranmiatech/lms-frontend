export type User = {
  id: string;
  name: string;
  fullName?: string;
  email: string;
  role: "admin" | "client" | "distributor" | "accountant" | "student" | "tutor" | "tutor";
  businessName?: string;
  address_Pickup_Location?: string;
  phone?: string;
};

export type LoginResponse = {
  // Matches backend login response: tokens at top-level and user returned as `user`
  success: boolean;
  message: string;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
};

export type RegisterResponse = {
  success: boolean;
  message: string;
  data: User;
};

export type TAuth = {
  user: User | null;
  token: string | null;
};

export type RegisterRequest = {
  // frontend may provide `name` or `fullName`; role is optional (converted to backend enum by api layer)
  name?: string;
  fullName?: string;
  role?: string;
  businessName?: string;
  address_Pickup_Location?: string;
  phone?: string;
  email: string;
  password: string;
};

export interface ProfileEducationInput {
  institution: string;
  country: string;
  city: string;
  degree: string;
  passingYear: number;
}

export interface ProfileAvailabilityInput {
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  timezone: string;
}

export interface CreateProfileRequest {
  userId: string;
  fullName: string;
  country: string;
  city: string;
  avatarUrl?: string;
  bio: string;
  yearOfExperience: number;
  pricePerHour: number;
  languageExpertise: string;
  aboutMe: string;
  teachingCategory: string;
  teachingSkills: string[];
  sessionDuration: number;
  videoUrl?: string;
  education: ProfileEducationInput[];
  availability: ProfileAvailabilityInput[];
}

export interface CreateProfileResponse {
  success: boolean;
  message: string;
  data: unknown;
}

export type LoginRequest = {
  email: string;
  password: string;
};
