import { baseApi } from "@/redux/hooks/baseApi";
import {
  GetNotificationsResponse,
  GetNotificationsParams,
  UnreadCountResponse,
  ReadAllNotificationsResponse,
  ReadSingleNotificationResponse,
  DeleteNotificationResponse,
} from "./adminNotificationType";

export const adminNotificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<GetNotificationsResponse, GetNotificationsParams | void>({
      query: (params) => {
        const cleanParams: Record<string, string | number> = {};
        if (params) {
          if (params.page !== undefined) cleanParams.page = params.page;
          if (params.limit !== undefined) cleanParams.limit = params.limit;
        }
        return {
          url: "/notifications",
          method: "GET",
          params: cleanParams,
        };
      },
      providesTags: ["Notifications"],
    }),

    getUnreadCount: builder.query<UnreadCountResponse, void>({
      query: () => ({
        url: "/notifications/unread-count",
        method: "GET",
      }),
      providesTags: ["Notifications"],
    }),

    markAllAsRead: builder.mutation<ReadAllNotificationsResponse, void>({
      query: () => ({
        url: "/notifications/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),

    markAsRead: builder.mutation<ReadSingleNotificationResponse, string>({
      query: (notificationId) => ({
        url: `/notifications/${notificationId}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),

    deleteNotification: builder.mutation<DeleteNotificationResponse, string>({
      query: (notificationId) => ({
        url: `/notifications/admin/${notificationId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAllAsReadMutation,
  useMarkAsReadMutation,
  useDeleteNotificationMutation,
} = adminNotificationApi;
