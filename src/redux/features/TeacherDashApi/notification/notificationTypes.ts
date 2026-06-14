// types/notification.types.ts

export type NotificationType =
    | "COURSE_UPDATE"
    | "ENROLLMENT"
    | "PAYMENT"
    | "MESSAGE"
    | "REVIEW"
    | "SYSTEM";

export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    body: string;
    data?: Record<string, unknown>;
    targetUrl?: string;
    isRead: boolean;
    createdAt: string;
    deliveredAt: string;
}

export interface NotificationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    unreadCount: number;
}

// ─── Request params ────────────────────────────────────────────────────────────

export interface GetNotificationsParams {
    page?: number;
    limit?: number;
    isRead?: boolean;
    type?: NotificationType;
}

// ─── API Responses ─────────────────────────────────────────────────────────────

export interface GetNotificationsResponse {
    success: boolean;
    data: Notification[];
    meta: NotificationMeta;
}

export interface UnreadCountResponse {
    success: boolean;
    data: {
        unreadCount: number;
    };
}

export interface MarkAllReadResponse {
    success: boolean;
    message: string;
    data: {
        updatedCount: number;
    };
}

export interface MarkOneReadResponse {
    success: boolean;
    message: string;
    data: Notification;
}

export interface DeleteNotificationResponse {
    success: boolean;
    message: string;
}