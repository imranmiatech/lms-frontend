// redux/features/notifications/notificationApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import type {
    GetNotificationsParams,
    GetNotificationsResponse,
    UnreadCountResponse,
    MarkAllReadResponse,
    MarkOneReadResponse,
    DeleteNotificationResponse,
} from "../../../features/TeacherDashApi/notification/notificationTypes";

export const notificationApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // GET /notifications
        getNotifications: builder.query<
            GetNotificationsResponse,
            GetNotificationsParams | void
        >({
            query: (params) => {
                const searchParams = new URLSearchParams();
                if (params?.page !== undefined)
                    searchParams.set("page", String(params.page));
                if (params?.limit !== undefined)
                    searchParams.set("limit", String(params.limit));
                if (params?.isRead !== undefined)
                    searchParams.set("isRead", String(params.isRead));
                if (params?.type !== undefined) searchParams.set("type", params.type);

                const qs = searchParams.toString();
                return { url: `/notifications${qs ? `?${qs}` : ""}` };
            },
            providesTags: ["Notifications"],
        }),

        // GET /notifications/unread-count
        getUnreadCount: builder.query<UnreadCountResponse, void>({
            query: () => "/notifications/unread-count",
            providesTags: ["Notifications"],
        }),

        // PATCH /notifications/read-all
        markAllAsRead: builder.mutation<MarkAllReadResponse, void>({
            query: () => ({
                url: "/notifications/read-all",
                method: "PATCH",
            }),
            invalidatesTags: ["Notifications"],
        }),

        // PATCH /notifications/:id/read
        markOneAsRead: builder.mutation<MarkOneReadResponse, string>({
            query: (notificationId) => ({
                url: `/notifications/${notificationId}/read`,
                method: "PATCH",
            }),
            invalidatesTags: ["Notifications"],
        }),

        // DELETE /notifications/:id
        deleteNotification: builder.mutation<DeleteNotificationResponse, string>({
            query: (notificationId) => ({
                url: `/notifications/${notificationId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Notifications"],
        }),
    }),
});

export const {
    useGetNotificationsQuery,
    useGetUnreadCountQuery,
    useMarkAllAsReadMutation,
    useMarkOneAsReadMutation,
    useDeleteNotificationMutation,
} = notificationApi;