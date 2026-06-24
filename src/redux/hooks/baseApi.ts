// @/redux/hooks/baseApi.ts
import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { API_BASE_URL, getApiConnectionErrorMessage } from "./apiConfig";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL || "https://daan-aktg.onrender.com",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = Cookies.get("token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    // ✅ Content-Type সেট করা হচ্ছে না।
    // JSON body → RTK Query নিজেই application/json সেট করে।
    // FormData body → browser নিজেই multipart/form-data + boundary সেট করে।
    // manually set করলে FormData upload ভেঙে যায়।
    return headers;
  },
});

const baseQueryWithErrorHandler: typeof rawBaseQuery = async (
  args,
  api,
  extraOptions,
) => {
  try {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error?.status === "FETCH_ERROR") {
      return {
        error: {
          ...result.error,
          error: getApiConnectionErrorMessage(),
        },
      };
    }

    if (result.error) {
      const isUnauthorized = result.error.status === 401;
      type ApiErrorData = { message?: string };
      const isProfileNotFound =
        result.error.status === 404 &&
        (result.error.data as ApiErrorData)?.message === "Profile not found";

      if (isUnauthorized || isProfileNotFound) {
        Cookies.remove("token");
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }
    }

    return result;
  } catch (error: unknown) {
    console.error("API Error:", error);

    let errorMessage = "Failed to fetch";
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return {
      error: {
        status: "FETCH_ERROR" as const,
        error: errorMessage,
      },
    };
  }
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithErrorHandler,
  tagTypes: [
    "User",
    "Course",
    "GroupClass",
    "Enrollment",
    "Contact",
    "Tutors",
    "Calendar",
    "Settings",
    "Dashboard",
    "Conversation",
    "Message",
    "Notifications",
    "Payment",
    "StudentLessons",
  ],
  endpoints: () => ({}),
});