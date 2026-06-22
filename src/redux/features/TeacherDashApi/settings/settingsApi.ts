// redux/features/settings/settingsApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import {
    PaymentInfo,
    NotificationPreferences,
    ChangePasswordRequest,
    ApiResponse,
} from "../settings/settingsTypes";

export const settingsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Payment Settings
        createPaymentInfo: builder.mutation<ApiResponse<PaymentInfo>, Omit<PaymentInfo, 'id' | 'userId' | 'stripeAccountId' | 'payoutsEnabled' | 'chargesEnabled' | 'bankLast4' | 'verifiedAt' | 'createdAt' | 'updatedAt'>>({
            query: (data) => ({
                url: "/settings/payment",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Settings"],
        }),

        updatePaymentInfo: builder.mutation<ApiResponse<PaymentInfo>, Omit<PaymentInfo, 'id' | 'userId' | 'stripeAccountId' | 'payoutsEnabled' | 'chargesEnabled' | 'bankLast4' | 'verifiedAt' | 'createdAt' | 'updatedAt'>>({
            query: (data) => ({
                url: "/settings/payment",
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: ["Settings"],
        }),

        getPaymentInfo: builder.query<ApiResponse<PaymentInfo>, void>({
            query: () => ({
                url: "/settings/payment",
                method: "GET",
            }),
            providesTags: ["Settings"],
        }),

        // Change Password
        changePassword: builder.mutation<ApiResponse<null>, ChangePasswordRequest>({
            query: (data) => ({
                url: "/settings/change-password",
                method: "PATCH",
                body: data,
            }),
        }),

        // Notification Preferences
        getNotificationPreferences: builder.query<ApiResponse<NotificationPreferences>, void>({
            query: () => ({
                url: "/settings/notifications",
                method: "GET",
            }),
            providesTags: ["Settings"],
        }),

        updateNotificationPreferences: builder.mutation<ApiResponse<NotificationPreferences>, NotificationPreferences>({
            query: (data) => ({
                url: "/settings/notifications",
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: ["Settings"],
        }),

        // Delete Account
        deleteAccount: builder.mutation<ApiResponse<null>, void>({
            query: () => ({
                url: "/auth/me",
                method: "DELETE",
            }),
            invalidatesTags: ["User"],
        }),
    }),
});

export const {
    useCreatePaymentInfoMutation,
    useUpdatePaymentInfoMutation,
    useGetPaymentInfoQuery,
    useChangePasswordMutation,
    useGetNotificationPreferencesQuery,
    useUpdateNotificationPreferencesMutation,
    useDeleteAccountMutation,
} = settingsApi;