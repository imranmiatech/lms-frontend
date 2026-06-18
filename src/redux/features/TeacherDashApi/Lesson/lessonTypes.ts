// ─── Enums ────────────────────────────────────────────────────────────────────

export type LessonStatus = "live" | "upcoming" | "completed" | "cancelled";

// ─── Nested Shapes ────────────────────────────────────────────────────────────

export interface LessonStudent {
    id: string;
    name: string;
    email: string;
    image: string | null;
}

export interface LessonDateTime {
    startsAt: string;
    endsAt: string;
    date: string;
    time: string;
}

export interface LessonDuration {
    minutes: number;
    label: string;
    sessionCount: number;
}

// ─── Single Lesson ────────────────────────────────────────────────────────────

export interface PrivateLesson {
    id: string;
    paymentId: string;
    student: LessonStudent;
    dateTime: LessonDateTime;
    duration: LessonDuration;
    amount: number;
    commissionAmount: number;
    tutorAmount: number;
    holdUntil: string | null;
    paidOutAt: string | null;
    currency: string;
    status: LessonStatus;
    paymentStatus: string;
    payoutStatus: string;
    canJoin: boolean;
    createdAt: string;
    updatedAt: string;
}

// ─── Meta ─────────────────────────────────────────────────────────────────────

export interface LessonMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    from: number;
    to: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
    filters: {
        status: string;
        search: string | null;
    };
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface GetPrivateLessonsResponse {
    success: boolean;
    data: PrivateLesson[];
    meta: LessonMeta;
}

// ─── Query Params ─────────────────────────────────────────────────────────────

export interface GetPrivateLessonsParams {
    page?: number;
    limit?: number;
    status?: LessonStatus | "all";
    search?: string;
}