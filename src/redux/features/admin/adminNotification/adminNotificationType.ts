export interface NotificationData {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  data?: {
    courseId?: string;
    [key: string]: any;
  };
  targetUrl: string;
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

export interface GetNotificationsResponse {
  success: boolean;
  data: NotificationData[];
  meta: NotificationMeta;
}

export interface UnreadCountResponse {
  success: boolean;
  data: {
    unreadCount: number;
  };
}

export interface ReadAllNotificationsResponse {
  success: boolean;
  message: string;
  data: {
    updatedCount: number;
  };
}

export interface ReadSingleNotificationResponse {
  success: boolean;
  message: string;
  data: NotificationData;
}

export interface DeleteNotificationResponse {
  success: boolean;
  message: string;
}

export interface GetNotificationsParams {
  page?: number;
  limit?: number;
}
