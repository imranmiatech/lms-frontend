import { baseApi } from "@/redux/hooks/baseApi";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  CreateProfileRequest,
  CreateProfileResponse,
} from "@/redux/types/auth.type";

export interface UserProfile {
  id: string;
  userId: string;
  country?: string;
  city?: string;
  avatarUrl: string | null;
  bio?: string;
  yearOfExperience?: number;
  pricePerHour?: number;
  languageExpertise?: string;
  aboutMe?: string;
  teachingCategory?: string;
  teachingSkills?: string[];
  sessionDuration?: number;
  videoUrl?: string;
  applicationStatus?: string;
  createdAt?: string;
  updatedAt?: string;
  averageRating?: number | null;
  totalReviews?: number;
  completedCoursesCount?: number;
  education?: {
    id: string;
    profileId: string;
    institution: string;
    country: string;
    city: string;
    degree: string;
    passingYear: number;
    createdAt: string;
    updatedAt: string;
  }[];
  availability?: {
    id: string;
    profileId: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    timezone: string;
    createdAt: string;
    updatedAt: string;
  }[];
  user: {
    id: string;
    email: string;
    fullName: string;
    role: string;
  };
}

export interface UpdateProfileRequest {
  fullName?: string;
  country?: string;
  city?: string;
  avatarUrl?: string;
  bio?: string;
  yearOfExperience?: number;
  pricePerHour?: number;
  languageExpertise?: string;
  aboutMe?: string;
  teachingCategory?: string;
  teachingSkills?: string[];
  sessionDuration?: number;
  videoUrl?: string;
  education?: {
    institution: string;
    country: string;
    city: string;
    degree: string;
    passingYear: number;
  }[];
  availability?: {
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    timezone: string;
  }[];
}

export interface DeleteAccountResponse {
  success: boolean;
  message: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User"],
    }),
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (userData) => {
        const providedRole = ((userData as RegisterRequest).role ?? "student").toString().toLowerCase();
        // Map frontend role names to backend enum (teacher -> TUTOR)
        const role = providedRole === "teacher" ? "TUTOR" : providedRole.toUpperCase();

        const nameValue = userData.name ?? (userData as RegisterRequest).fullName ?? "";

        return {
          url: "/auth/register",
          method: "POST",
          // Match backend expected body: fullName, email, password, role
          body: {
            fullName: nameValue,
            email: userData.email,
            password: userData.password,
            role,
          },
        };
      },
    }),
    createProfile: builder.mutation<CreateProfileResponse, CreateProfileRequest | FormData>({
      query: (profileData) => ({
        url: "/profile/create",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: ["User"],
    }),
    getMyProfile: builder.query<UserProfile, void>({
      query: () => ({
        url: "/profile/my",
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    updateMyProfile: builder.mutation<UserProfile, UpdateProfileRequest | FormData>({
      query: (data) => ({
        url: "/profile/update",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    deleteMyAccount: builder.mutation<DeleteAccountResponse, void>({
      query: () => ({
        url: "/auth/me",
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
    forgotPassword: builder.mutation<{ success: boolean; message: string }, { email: string }>({
      query: (body) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body,
      }),
    }),
    resetPassword: builder.mutation<
      { success: boolean; message: string },
      { email: string; otp: string; newPassword: string }
    >({
      query: (body) => ({
        url: "/auth/reset-password",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useCreateProfileMutation,
  useGetMyProfileQuery,        // ← add this
  useUpdateMyProfileMutation,  // ← add this
  useDeleteMyAccountMutation,  // ← add this
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
