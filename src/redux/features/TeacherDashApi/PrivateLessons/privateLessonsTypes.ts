export interface PrivateLessonStudent {
    id: string;
    name: string;
    email: string;
    image: string | null;
}

export interface PrivateLessonDateTime {
    startsAt: string;
    endsAt: string;
    date: string;
    time: string;
}

export interface PrivateLessonDuration {
    minutes: number;
    label: string;
    sessionCount: number;
}

export interface PrivateLesson {
    id: string;
    paymentId: string;
    student: PrivateLessonStudent;
    dateTime: PrivateLessonDateTime;
    duration: PrivateLessonDuration;
    amount: number;
    commissionAmount: number;
    tutorAmount: number;
    holdUntil: string | null;
    paidOutAt: string | null;
    currency: string;
    status: string;
    paymentStatus: string;
    payoutStatus: string;
    canJoin: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface PrivateLessonsMeta {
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

export interface PrivateLessonsResponse {
    success: boolean;
    data: PrivateLesson[];
    meta: PrivateLessonsMeta;
}
