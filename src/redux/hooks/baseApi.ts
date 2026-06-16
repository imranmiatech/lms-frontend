// @/redux/hooks/baseApi.ts
import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const baseURL = import.meta.env.VITE_API_ENDPOINT;

if (!baseURL) {
  throw new Error("VITE_API_ENDPOINT is not defined in environment variables");
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: baseURL,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = Cookies.get("token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

type ApiErrorResponse = {
  message?: string;
};

const baseQueryWithErrorHandler: typeof rawBaseQuery = async (
  args,
  api,
  extraOptions,
) => {
  try {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error) {
      const isUnauthorized = result.error.status === 401;
      const isProfileNotFound =
        result.error.status === 404 &&
        (result.error.data as ApiErrorResponse)?.message === "Profile not found";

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
  tagTypes: ["User", "Course", "Enrollment", "Contact", "Tutors", "Calendar", "Settings"],
  endpoints: () => ({}),
});