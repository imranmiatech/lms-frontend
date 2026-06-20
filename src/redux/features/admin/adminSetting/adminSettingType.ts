export interface AdminProfileData {
  id: string | null;
  userId: string;
  fullName: string;
  firstName: string | null;
  lastName: string | null;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  role: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminProfileResponse {
  success: boolean;
  message?: string;
  data: AdminProfileData;
}

export interface SaveAdminProfileRequest {
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  avatarUrl: string | null;
}

export interface PaymentInfoData {
  id: string;
  userId: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface PaymentInfoResponse {
  success: boolean;
  message?: string;
  data: PaymentInfoData;
}

export interface SavePaymentInfoRequest {
  paymentMethod: string;
  legalName: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  routingNumber: string;
}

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

export interface NotificationPreferencesResponse {
  success: boolean;
  message?: string;
  data: NotificationPreferences;
}

export interface UpdateNotificationPreferencesRequest {
  notifyCourseUpdates?: boolean;
  notifyNewContent?: boolean;
  notifyLessonReminders?: boolean;
  notifyNewMessages?: boolean;
  notifyWeeklyDigest?: boolean;
}
