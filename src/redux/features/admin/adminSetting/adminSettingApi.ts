import { baseApi } from "@/redux/hooks/baseApi";
import {
  AdminProfileResponse,
  SaveAdminProfileRequest,
  PaymentInfoResponse,
  SavePaymentInfoRequest,
  ChangePasswordRequest,
  ChangePasswordResponse,
  NotificationPreferencesResponse,
  UpdateNotificationPreferencesRequest,
} from "./adminSettingType";

export const adminSettingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminProfile: builder.query<AdminProfileResponse, void>({
      query: () => ({
        url: "/admindashboard/profile",
        method: "GET",
      }),
      providesTags: ["Settings"],
    }),

    saveAdminProfile: builder.mutation<AdminProfileResponse, SaveAdminProfileRequest>({
      query: (body) => ({
        url: "/admindashboard/profile",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),

    getPaymentInfo: builder.query<PaymentInfoResponse, void>({
      query: () => ({
        url: "/settings/payment",
        method: "GET",
      }),
      providesTags: ["Settings"],
    }),

    createPaymentInfo: builder.mutation<PaymentInfoResponse, SavePaymentInfoRequest>({
      query: (body) => ({
        url: "/settings/payment",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),

    updatePaymentInfo: builder.mutation<PaymentInfoResponse, SavePaymentInfoRequest>({
      query: (body) => ({
        url: "/settings/payment",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),

    changePassword: builder.mutation<ChangePasswordResponse, ChangePasswordRequest>({
      query: (body) => ({
        url: "/settings/change-password",
        method: "PATCH",
        body,
      }),
    }),

    getNotificationPreferences: builder.query<NotificationPreferencesResponse, void>({
      query: () => ({
        url: "/settings/notifications",
        method: "GET",
      }),
      providesTags: ["Settings"],
    }),

    updateNotificationPreferences: builder.mutation<NotificationPreferencesResponse, UpdateNotificationPreferencesRequest>({
      query: (body) => ({
        url: "/settings/notifications",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
  }),
});

export const {
  useGetAdminProfileQuery,
  useSaveAdminProfileMutation,
  useGetPaymentInfoQuery,
  useCreatePaymentInfoMutation,
  useUpdatePaymentInfoMutation,
  useChangePasswordMutation,
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} = adminSettingApi;
