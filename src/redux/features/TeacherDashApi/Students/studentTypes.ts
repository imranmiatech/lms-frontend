// types/studentTypes.ts

// ─── List Endpoint Types (/users/tutor/students) ────────────────────────────

export interface GroupCourseSummary {
    id: string;
    title: string;
    joined: string;
}

export interface StudentListItem {
    studentId: string;
    studentName: string;
    studentEmail: string;
    studentImage: string | null;
    courses: number;
    lessonCompleted: number;
    joined: string;
    activeCourses: string[]; // e.g. ["group", "private"]
    groupCourses: GroupCourseSummary[];
    privateHireCount: number;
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

export interface StudentListFilters {
    search: string | null;
    type: string;
}

export interface GetStudentsResponse {
    success: boolean;
    data: StudentListItem[];
    meta: PaginationMeta;
    filters: StudentListFilters;
}

// ─── Query Params for GET /users/tutor/students ──────────────────────────────

export interface GetStudentsParams {
    page?: number;
    limit?: number;
    type?: "all" | "group" | "private";
    search?: string;
}

// ─── Detail Endpoint Types (/users/tutor/students/{studentId}) ───────────────

export interface GroupCourseDetail {
    enrollmentId: string;
    id: string;
    title: string;
    image: string;
    startDate: string;
    joined: string;
}

export interface CompletedLesson {
    lessonId: string;
    title: string;
    completedAt: string;
}

export interface PrivatePayment {
    paymentId: string;
    amount: number;
    date: string;
    status: string;
}

export interface StudentDetail {
    studentId: string;
    studentName: string;
    studentEmail: string;
    studentImage: string | null;
    country: string | null;
    city: string | null;
    courses: number;
    lessonCompleted: number;
    joined: string;
    activeCourses: string[];
    groupCourses: GroupCourseDetail[];
    completedLessons: CompletedLesson[];
    privatePayments: PrivatePayment[];
}

export interface GetStudentDetailResponse {
    success: boolean;
    data: StudentDetail;
}

// ─── Delete Endpoint Types (DELETE /users/tutor/students/{studentId}) ────────

export interface DeleteStudentData {
    studentId: string;
    courseIds: string[];
    deletedProgress: number;
    deletedCompletions: number;
    deletedEnrollments: number;
}

export interface DeleteStudentResponse {
    success: boolean;
    message: string;
    data: DeleteStudentData;
}