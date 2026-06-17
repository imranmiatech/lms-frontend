// ─── Enums ────────────────────────────────────────────────────────────────────

export type LessonStatus = "Live" | "Upcoming" | "Completed" | "Cancelled";

// ─── Single Lesson ────────────────────────────────────────────────────────────

export interface PrivateLesson {
    id: string;
    lessonName: string;
    lessonType: string;
    userName: string;
    email: string;
    date: string;       // ISO date string from API
    time: string;       // e.g. "10:00 AM"
    duration: string;   // e.g. "60 min"
    status: LessonStatus;
    isLive: boolean;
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