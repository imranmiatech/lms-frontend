// types/settingsTypes.ts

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
    createdAt?: string;
    updatedAt?: string;
}

export interface NotificationPreferences {
    notifyCourseUpdates: boolean;
    notifyNewContent: boolean;
    notifyLessonReminders: boolean;
    notifyNewMessages: boolean;
    notifyWeeklyDigest: boolean;
}

export interface ChangePasswordRequest {
    currentPassword: string;
    newPassword: string;
}

export interface ApiResponse<T = unknown> {
    success: boolean;
    message?: string;
    data?: T;
}