export interface PayoutTeacher {
  id: string;
  name: string;
  email: string;
}

export interface Payout {
  payoutId: string;
  teacher: PayoutTeacher;
  amount: number;
  amountLabel: string;
  grossAmount: number;
  grossAmountLabel: string;
  commissionAmount: number;
  commissionAmountLabel: string;
  currency: string;
  method: string;
  date: string;
  dateLabel: string;
  status: string;
  statusLabel: string;
  paidAt: string | null;
  holdUntil: string | null;
  paidOutAt: string | null;
  payoutTransferId: string | null;
  payoutFailureReason: string | null;
}

export interface PayoutFilters {
  search: string | null;
  status: string;
}

export interface PayoutMeta {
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

export interface PayoutManagementData {
  title: string;
  subtitle: string;
  payouts: Payout[];
  filters: PayoutFilters;
  meta: PayoutMeta;
}

export interface PayoutManagementResponse {
  success: boolean;
  data: PayoutManagementData;
}

export interface PayoutQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}
