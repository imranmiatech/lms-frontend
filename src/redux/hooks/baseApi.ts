// @/redux/hooks/baseApi.ts
import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { API_BASE_URL, getApiConnectionErrorMessage } from "./apiConfig";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL || "https://api.braens.eu",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = Cookies.get("token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }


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

      // Don't redirect on auth endpoints — those 401s mean wrong credentials,
      // not an expired session. Only redirect for authenticated/protected routes.
      const requestUrl = typeof args === "string" ? args : args?.url ?? "";
      const isAuthEndpoint = [
        "/auth/login",
        "/auth/register",
        "/auth/forgot-password",
        "/auth/reset-password",
      ].some((path) => requestUrl.includes(path));

      if (!isAuthEndpoint && (isUnauthorized || isProfileNotFound)) {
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
    "Subscriptions",
  ],
  endpoints: () => ({}),
});