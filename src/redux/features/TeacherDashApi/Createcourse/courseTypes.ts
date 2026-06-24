// types/courseTypes.ts

// ─────────────────────────────────────────────
// Request / payload types
// ─────────────────────────────────────────────

/**
 * A single curriculum item as sent to POST /course/create or
 * PATCH /course/{id}/curriculum-items/{curriculumItemId}.
 *
 * Swagger expects:
 *   date: "2026-07-06"          ← plain date string (YYYY-MM-DD), NOT ISO
 *   time: "14:00"               ← 24-hour "HH:MM", NOT "10:00 AM"
 */
export interface CurriculumItemPayload {
    title: string;
    date: string; // "YYYY-MM-DD"
    time: string; // "HH:MM" (24-hour)
}

export interface CoursePayload {
    title: string;
    category: string;
    description: string;
    extraInfos: string[];
    topics: string[];
    requirement: string;
    image: string;
    curriculums: string[];         // comma-separated lesson titles (initial creation)
    curriculumItems?: CurriculumItemPayload[];
    startDate: string;             // "YYYY-MM-DD" for API; stored as ISO in redux
    time: string;                  // "HH:MM" (24-hour)
    timeZone: string;
    classDuration: number;
    language: string;
    courseDuration: number;
    pricePerStudent: number;
    minStudent: number;
    maxStudent: number;
    enrollmentDeadline: string;    // "YYYY-MM-DD" for API; stored as ISO in redux
}

// ─────────────────────────────────────────────
// Response types (as returned by the backend)
// ─────────────────────────────────────────────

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

/**
 * A curriculum/lesson item as returned by the backend.
 *
 * Swagger response shape:
 *   id:       "989bdbc3-..."
 *   courseId: "0cded170-..."
 *   title:    "Introduction"
 *   date:     "2026-07-06T00:00:00.000Z"  ← full ISO (backend adds time part)
 *   time:     "14:00"                      ← 24-hour "HH:MM"
 */
export interface CurriculumItem {
    id: string;
    courseId: string;
    title: string;
    date: string; // ISO date string from backend, e.g. "2026-07-06T00:00:00.000Z"
    time: string; // 24-hour clock, e.g. "14:00"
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
    image: string | null;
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
    date?: string;  // "YYYY-MM-DD"
    time?: string;  // "HH:MM" (24-hour)
}

export interface UpdateCurriculumItemResponse {
    success: boolean;
    message: string;
    data: CurriculumItem;
}

// ─────────────────────────────────────────────
// Redux state
// ─────────────────────────────────────────────

/**
 * The Redux form wizard state.
 *
 * Date/time fields are stored in their most useful UI form here:
 *   startDate / enrollmentDeadline → ISO string (for easy Date construction)
 *   time                           → "HH:MM" 24-hour (matches API & <input type="time">)
 *
 * CurriculumItem.time is also "HH:MM" 24-hour to match the API.
 */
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
    curriculums: CurriculumItem[];

    // Step 3: Schedule
    startDate: string;            // ISO string in redux, e.g. "2026-07-06T00:00:00.000Z"
    time: string;                 // "HH:MM" 24-hour, e.g. "14:00"
    timeZone: string;
    classDuration: number;
    language: string;
    courseDuration: number;

    // Step 4: Pricing & Capacity
    pricePerStudent: number;
    minStudent: number;
    maxStudent: number;
    enrollmentDeadline: string;   // ISO string in redux

    // Meta
    courseId: string | null;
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

// ─────────────────────────────────────────────
// Group classes (separate feature)
// ─────────────────────────────────────────────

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