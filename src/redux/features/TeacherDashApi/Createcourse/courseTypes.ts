// types/courseTypes.ts

export interface CurriculumItemPayload {
    title: string;
    date: string; // ISO string
    time: string; // "HH:MM AM/PM"
}

export interface CoursePayload {
    title: string;
    category: string;
    description: string;
    extraInfos: string[];
    topics: string[];
    requirement: string;
    image: string;
    curriculums: string[]; // sent as plain titles on initial course creation
    curriculumItems?: CurriculumItemPayload[];
    startDate: string; // ISO string
    time: string;
    timeZone: string;
    classDuration: number;
    language: string;
    courseDuration: number;
    pricePerStudent: number;
    minStudent: number;
    maxStudent: number;
    enrollmentDeadline: string; // ISO string
}

export interface TutorProfile {
    avatarUrl: string | null;
    averageRating: number | null;
    totalReviews: number;
    teachingCategory: string | null;
    completedCoursesCount: number;
}

export interface Tutor {
    id: string;
    fullName: string;
    email: string;
    role: string;
    profile: TutorProfile;
}

// A single curriculum/lesson item as returned by the backend once a course
// exists. This is the shape the PATCH /course/{id}/curriculum-items/{curriculumItemId}
// endpoint reads and writes.
export interface CurriculumItem {
    id: string;
    courseId: string;
    title: string;
    date: string; // ISO date string, e.g. "2026-07-08T00:00:00.000Z"
    time: string; // 12-hour clock string, e.g. "10:00 AM"
}

export interface Course {
    id: string;
    tutorId: string;
    title: string;
    category: string;
    description: string;
    extraInfos: string[];
    topics: string[];
    requirement: string;
    image: string;
    curriculums: string[];
    curriculumItems?: CurriculumItem[];
    startDate: string;
    time: string;
    timeZone: string;
    classDuration: number;
    language: string;
    courseDuration: number;
    pricePerStudent: number;
    minStudent: number;
    maxStudent: number;
    enrollmentDeadline: string;
    createdAt: string;
    updatedAt: string;
    tutor?: Tutor;
    enrolledStudentCount?: number;
    enrollmentPercentage?: number;
}

export interface CourseResponse {
    success: boolean;
    message: string;
    data: Course;
}

export interface CoursesListResponse {
    success: boolean;
    filters?: Record<string, string>;
    data: Course[];
}

export interface DeleteCourseResponse {
    success: boolean;
    message: string;
}

// Payload/response for PATCH /course/{id}/curriculum-items/{curriculumItemId}
export interface UpdateCurriculumItemPayload {
    title?: string;
    date?: string; // ISO date string
    time?: string; // "HH:MM AM/PM"
}

export interface UpdateCurriculumItemResponse {
    success: boolean;
    message: string;
    data: CurriculumItem;
}

// Redux state for course form wizard
export interface CourseFormState {
    // Step 1: Basic Info
    title: string;
    category: string;
    description: string;
    extraInfos: string[];
    topics: string[];
    requirement: string;
    image: string;

    // Step 2: Lessons / Curriculum
    // Stored as full curriculum items (not plain strings) so each lesson
    // can carry its own backend id, date and time once the course exists.
    curriculums: CurriculumItem[];

    // Step 3: Schedule
    startDate: string;
    time: string;
    timeZone: string;
    classDuration: number;
    language: string;
    courseDuration: number;

    // Step 4: Pricing & Capacity
    pricePerStudent: number;
    minStudent: number;
    maxStudent: number;
    enrollmentDeadline: string;

    // Meta
    courseId: string | null; // set after first creation (for edit/patch flow)
}

export const initialCourseFormState: CourseFormState = {
    title: "",
    category: "",
    description: "",
    extraInfos: [],
    topics: [],
    requirement: "",
    image: "",
    curriculums: [],
    startDate: "",
    time: "",
    timeZone: "",
    classDuration: 45,
    language: "English",
    courseDuration: 8,
    pricePerStudent: 0,
    minStudent: 1,
    maxStudent: 20,
    enrollmentDeadline: "",
    courseId: null,
};

export interface TutorGroupClass {
    courseId: string;
    title: string;
    category: string;
    image: string;
    status: string;
    statusLabel: string;
    progress: {
        completedLessons: number;
        totalLessons: number;
        percentage: number;
        label: string;
    };
    nextClass: {
        id: string;
        title: string;
        date: string;
        dateLabel: string;
        time: string;
        status: string;
    };
    price: string;
    enrolled: {
        current: number;
        max: number;
        label: string;
    };
    actions: {
        manageCourse: string;
        viewStudents: string;
        deleteCourse: string;
    };
}

export interface TutorGroupClassesResponse {
    success: boolean;
    filters?: {
        search: string | null;
        status: string;
    };
    data: TutorGroupClass[];
}