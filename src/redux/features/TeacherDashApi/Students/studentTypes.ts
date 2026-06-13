// ─── GET /users/tutor/students ───────────────────────────────────────────────

export interface GroupCourseSummary {
    id: string;
    title: string;
    joined: string; // ISO date string
}

export interface StudentListItem {
    studentId: string;
    studentName: string;
    studentEmail: string;
    studentImage: string | null;
    courses: number;
    lessonCompleted: number;
    joined: string; // ISO date string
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

export interface GetStudentsParams {
    page?: number;
    limit?: number;
    type?: "all" | "group" | "private";
    search?: string;
}

// ─── DELETE /users/tutor/students/{studentId} ─────────────────────────────────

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

// ─── GET /users/{id} ─────────────────────────────────────────────────────────

export interface UserProfile {
    id: string;
    userId: string;
    country: string | null;
    city: string | null;
    avatarUrl: string | null;
    bio: string | null;
    yearOfExperience: number | null;
    pricePerHour: number | null;
    languageExpertise: string | null;
    aboutMe: string | null;
    teachingCategory: string | null;
    teachingSkills: string[];
    sessionDuration: number;
    videoUrl: string | null;
    applicationStatus: string;
    createdAt: string;
    updatedAt: string;
    averageRating: number | null;
    totalReviews: number;
}

// This endpoint returns the user object directly (no { data: ... } wrapper)
export interface GetUserDetailResponse {
    id: string;
    fullName: string;
    email: string;
    createdAt: string;
    isEmailVerified: boolean;
    role: string;
    updatedAt: string;
    notifyCourseUpdates: boolean;
    notifyNewContent: boolean;
    notifyLessonReminders: boolean;
    notifyNewMessages: boolean;
    notifyWeeklyDigest: boolean;
    profile: UserProfile;
}