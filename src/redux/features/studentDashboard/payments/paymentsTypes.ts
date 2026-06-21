export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T | null;
  error?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  from: number;
  to: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface PaymentMethod {
  label: string;
  provider: string;
  brand: string | null;
  last4: string | null;
}

export interface PaymentTeacher {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export interface PaymentCourse {
  id: string;
  title: string;
  image: string | null;
}

export interface Transaction {
  invoice: string;
  transactionId: string;
  paymentMethod: PaymentMethod;
  teacher: PaymentTeacher;
  course: PaymentCourse;
  amount: number;
  commissionAmount: number;
  tutorAmount: number;
  holdUntil: string;
  paidOutAt: string | null;
  type: string; // e.g. "group" or "private"
  date: string;
  status: string; // e.g. "paid", "pending", "cancelled", "failed"
}

export interface GetTransactionsParams {
  page?: number;
  limit?: number;
  status?: string; // "PENDING", "PAID", "CANCELLED", "FAILED"
  type?: string; // "GROUP", "PRIVATE"
}

export interface TransactionsResponse extends ApiResponse<Transaction[]> {
  data: Transaction[];
  meta: PaginationMeta;
}

export interface PaymentStatsCards {
  totalSpent: {
    amount: number;
    paymentCount: number;
  };
  totalCourses: {
    count: number;
    enrolledThisMonth: number;
  };
  thisMonth: {
    amount: number;
    paymentCount: number;
  };
}

export interface PaymentStatsResponse extends ApiResponse<{ cards: PaymentStatsCards }> {
  data: {
    cards: PaymentStatsCards;
  };
}
