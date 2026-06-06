import { baseApi } from "@/redux/hooks/baseApi";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "@/redux/types/auth.type";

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
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
