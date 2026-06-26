// ─── GET /payment/tutor/dashboard/meta ──────────────────────────────────────

export interface EarningCard {
    amount: number;
    label: string;
}

export interface ThisMonthCard {
    amount: number;
    changePercentage: number;
    label: string;
}

export interface RevenueDataPoint {
    month: string;
    amount: number;
}

export interface RevenueOverview {
    period: string;
    interval: string;
    data: RevenueDataPoint[];
}

export interface PaidStudentBreakdown {
    count: number;
    percentage: number;
}

export interface PaidStudent {
    total: number;
    group: PaidStudentBreakdown;
    private: PaidStudentBreakdown;
}

export interface TutorDashboardMetaData {
    cards: {
        totalEarning: EarningCard;
        thisMonth: ThisMonthCard;
        pendingPayout: EarningCard;
    };
    revenueOverview: RevenueOverview;
    paidStudent: PaidStudent;
}

export interface TutorDashboardMetaResponse {
    success: boolean;
    data: TutorDashboardMetaData;
}

// ─── GET /payment/tutor/dashboard/transactions ──────────────────────────────

export interface PaymentMethod {
    label: string;
    provider: string | null;
    brand: string | null;
    last4: string | null;
}

export interface TransactionStudent {
    id: string;
    name: string;
    email: string;
    image: string | null;
}

export interface TransactionCourse {
    id: string;
    title: string;
    image: string | null;
}

export type TransactionType = "group" | "private";
export type TransactionStatus = "paid" | "pending" | "failed";

export interface TutorTransaction {
    transactionId: string;
    studentId: string;
    studentName: string;
    studentImage: string | null;
    studentEmail: string;
    courseId: string;
    courseTitle: string;
    amount: number;
    commissionAmount: number;
    tutorAmount: number;
    holdUntil: string;
    paidOutAt: string | null;
    type: TransactionType;
    date: string;
    status: TransactionStatus;
    payoutStatus: string;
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

export interface GetTutorTransactionsParams {
    page?: number;
    limit?: number;
}

export interface TutorDashboardTransactionsResponse {
    success: boolean;
    data: TutorTransaction[];
    meta: PaginationMeta;
}