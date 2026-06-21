export interface TeacherOrStudent {
  id: string;
  name: string;
  email: string;
}

export interface PaymentCourse {
  id: string;
  title: string;
}

export interface AmountDetail {
  amount: number;
  amountLabel: string;
}

export interface PaymentSummary {
  totalRevenue: AmountDetail;
  commissionRevenue: AmountDetail;
  pendingPayments: AmountDetail;
  completedPayouts: AmountDetail;
}

export interface FilteredSummary {
  totalRevenue: number;
  commissionRevenue: number;
}

export interface Transaction {
  transactionId: string;
  transactionCode: string;
  teacher: TeacherOrStudent;
  student: TeacherOrStudent;
  course: PaymentCourse | null;
  amount: number;
  amountLabel: string;
  commissionAmount: number;
  commissionAmountLabel: string;
  tutorAmount: number;
  tutorAmountLabel: string;
  currency: string;
  type: "PRIVATE" | "GROUP";
  typeLabel: string;
  date: string;
  dateLabel: string;
  status: string;
  statusLabel: string;
  payoutStatus: string;
  payoutStatusLabel: string;
  holdUntil: string | null;
  holdUntilLabel: string | null;
  paidOutAt: string | null;
  payoutTransferId: string | null;
  payoutFailureReason: string | null;
}

export interface PaymentFilters {
  search: string | null;
  type: string;
  status: string;
}

export interface PaymentMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  from: number;
  to: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  showingLabel: string;
}

export interface PaymentOverviewData {
  title: string;
  subtitle: string;
  summary: PaymentSummary;
  transactions: Transaction[];
  filteredSummary: FilteredSummary;
  filters: PaymentFilters;
  meta: PaymentMeta;
}

export interface PaymentOverviewResponse {
  success: boolean;
  data: PaymentOverviewData;
}

export interface PaymentQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
  status?: string;
}
