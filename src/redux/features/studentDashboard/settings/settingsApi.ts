import { baseApi } from "@/redux/hooks/baseApi";

export interface ChangePasswordRequest {
  currentPassword?: string;
  newPassword?: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
}

export interface NotificationPreferences {
  notifyCourseUpdates: boolean;
  notifyNewContent: boolean;
  notifyLessonReminders: boolean;
  notifyNewMessages: boolean;
  notifyWeeklyDigest: boolean;
}

export interface GetNotificationsResponse {
  success: boolean;
  data: NotificationPreferences;
}

export interface UpdateNotificationsResponse {
  success: boolean;
  message: string;
  data: NotificationPreferences;
}

export interface PaymentInfo {
  id?: string;
  userId?: string;
  paymentMethod: string;
  legalName: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  routingNumber: string;
  stripeAccountId?: string | null;
  payoutsEnabled?: boolean;
  chargesEnabled?: boolean;
  bankLast4?: string | null;
  verifiedAt?: string | null;
}

export interface GetPaymentResponse {
  success: boolean;
  data: PaymentInfo;
}

export interface PaymentMutationResponse {
  success: boolean;
  message: string;
  data: PaymentInfo;
}

export const studentSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    changePassword: builder.mutation<ChangePasswordResponse, ChangePasswordRequest>({
      query: (data) => ({
        url: "/settings/change-password",
        method: "PATCH",
        body: data,
      }),
    }),
    getNotificationPreferences: builder.query<GetNotificationsResponse, void>({
      query: () => ({
        url: "/settings/notifications",
        method: "GET",
      }),
      providesTags: ["Settings"],
    }),
    updateNotificationPreferences: builder.mutation<UpdateNotificationsResponse, NotificationPreferences>({
      query: (data) => ({
        url: "/settings/notifications",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Settings"],
    }),
    getPaymentInfo: builder.query<GetPaymentResponse, void>({
      query: () => ({
        url: "/settings/payment",
        method: "GET",
      }),
      providesTags: ["Settings"],
    }),
    createPaymentInfo: builder.mutation<PaymentMutationResponse, PaymentInfo>({
      query: (data) => ({
        url: "/settings/payment",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Settings"],
    }),
    updatePaymentInfo: builder.mutation<PaymentMutationResponse, PaymentInfo>({
      query: (data) => ({
        url: "/settings/payment",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Settings"],
    }),
  }),
});

export const {
  useChangePasswordMutation,
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
  useGetPaymentInfoQuery,
  useCreatePaymentInfoMutation,
  useUpdatePaymentInfoMutation,
} = studentSettingsApi;
