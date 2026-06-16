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
  }),
});

export const {
  useChangePasswordMutation,
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} = studentSettingsApi;
