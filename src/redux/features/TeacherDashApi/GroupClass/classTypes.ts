// ─── Shared Base Interface ─────────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
    success: boolean;
    message?: string;
    data?: T | null;
    error?: string;
}

// ─── Lesson ───────────────────────────────────────────────────────────────────
export type LessonStatus = "upcoming" | "live" | "completed";

export interface Lesson {
    id: string;
    title: string;
    date: string;
    time: string;
    status: LessonStatus;
    attendant: number | null;
    joinAvailable: boolean;
}

export interface LessonsResponse extends ApiResponse<Lesson[]> {
    data: Lesson[];
}

// ─── Resource ─────────────────────────────────────────────────────────────────
export interface Resource {
    resourceId: string;
    name: string;
    url: string;
    size: string;
    downloads: number;
    createdAt: string;
}

export interface ResourcesResponse extends ApiResponse<Resource[]> {
    data: Resource[];
}

export interface AddResourcePayload {
    name: string;
    url: string;
    size: string;
}

export interface AddResourceResponse extends ApiResponse<Resource> {
    data: Resource;
}

export interface DeleteResourceResponse extends ApiResponse<null> {
    message: string;
}

// ─── Student ──────────────────────────────────────────────────────────────────
export interface Student {
    enrollmentId: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    studentImage?: string | null;
    enrolled: string;
    lessonCompleted: number;
}

export interface StudentsResponse extends ApiResponse<Student[]> {
    data: Student[];
    meta: PaginationMeta;
    filters: {
        search: string | null;
    };
}

export interface EnrolledStudentsResponse extends ApiResponse<Student[]> {
    data: Student[];
}

export interface DeleteStudentResponse extends ApiResponse<{
    courseId: string;
    studentId: string;
    deletedEnrollment: number;
    deletedProgress: number;
    deletedCompletion: number;
}> {
    message: string;
    data: {
        courseId: string;
        studentId: string;
        deletedEnrollment: number;
        deletedProgress: number;
        deletedCompletion: number;
    };
}

// ─── Meta / Overview ──────────────────────────────────────────────────────────
export interface NextLesson {
    id: string;
    title: string;
    date: string;
    time: string;
    status: LessonStatus;
}

export interface ClassStats {
    enrolledStudents: number;
    totalEarning: number;
    nextLesson: NextLesson | null;
}

export interface ClassMetaResponse extends ApiResponse<ClassStats> {
    data: ClassStats;
}

export interface CourseInfo {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    startDate: string;
    time: string;
    timeZone: string;
}

export interface ClassOverviewResponse extends ApiResponse<{
    course: CourseInfo;
    stats: ClassStats;
}> {
    data: {
        course: CourseInfo;
        stats: ClassStats;
    };
}

// ─── Shared ───────────────────────────────────────────────────────────────────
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

// ─── Utility Functions ─────────────────────────────────────────────────────────
export const getSafeData = <T>(
    response: ApiResponse<T> | undefined,
    defaultValue: T
): T => {
    if (!response?.success || response.data === undefined || response.data === null) {
        return defaultValue;
    }
    return response.data;
};

export const getSafeArray = <T>(
    response: ApiResponse<T[]> | undefined,
    defaultValue: T[] = []
): T[] => {
    if (!response?.success || !response.data || !Array.isArray(response.data)) {
        return defaultValue;
    }
    return response.data;
};

export const getPaginationSafe = (
    response: StudentsResponse | undefined,
    defaultValue: PaginationMeta = {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        from: 0,
        to: 0,
        hasPreviousPage: false,
        hasNextPage: false,
    }
): PaginationMeta => {
    if (!response?.success || !response.meta) {
        return defaultValue;
    }
    return response.meta;
};

// ─── Type Guards ──────────────────────────────────────────────────────────────
export const isApiError = (error: unknown): error is { message: string; status?: number } => {
    return typeof error === 'object' && error !== null && 'message' in error;
};

export const hasData = <T>(response: ApiResponse<T> | undefined): response is ApiResponse<T> & { data: NonNullable<T> } => {
    return !!response?.success && response.data !== undefined && response.data !== null;
};