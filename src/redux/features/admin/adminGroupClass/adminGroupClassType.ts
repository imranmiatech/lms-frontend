export interface FilterOption {
  label: string;
  value: string;
  email?: string;
}

export interface AdminGroupClassFilters {
  search: string | null;
  status: string;
  category: string;
  teacherId: string;
  options: {
    statuses: FilterOption[];
    categories: FilterOption[];
    teachers: FilterOption[];
  };
}

export interface AdminGroupClassMeta {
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

export interface AdminGroupClassTeacher {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string | null;
  image?: string | null;
  bio?: string | null;
}

export interface AdminGroupClassLesson {
  index: number;
  title: string;
  date: string;
  time: string;
  startsAt: string;
  endsAt: string;
  status: string;
}

export interface AdminEnrolledStudent {
  id: string;
  studentId?: string;
  name?: string;
  email?: string;
  image?: string;
  avatar?: string;
  enrolledDate?: string;
  enrolledTime?: string;
  createdAt?: string;
  student?: {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
    image?: string;
  };
}

export interface AdminGroupClassListItem {
  id?: string;
  courseId?: string;
  title?: string;
  category: string;
  status: string;
  statusLabel: string;
  teacher?: AdminGroupClassTeacher;
  studentCount?: number;
  revenue?: number;
  // Flattened mapping supports for backward compatibility with mock view
  courseName?: string;
  teacherName?: string;
  teacherEmail?: string;
}

export interface AdminGroupClassesResponse {
  success: boolean;
  data: {
    title: string;
    subtitle: string;
    classes: AdminGroupClassListItem[];
    filters: AdminGroupClassFilters;
    meta: AdminGroupClassMeta;
  };
}

export interface AdminGroupClassCourse {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  language: string;
  classDuration: number;
  pricePerStudent: number;
  minStudent: number;
  maxStudent: number;
  enrollmentDeadline: string;
  startDate: string;
  time: string;
  timeZone: string;
  status: string;
  statusLabel: string;
}

export interface AdminGroupClassDetailResponse {
  success: boolean;
  data: {
    backLink: string;
    course: AdminGroupClassCourse;
    teacher: AdminGroupClassTeacher;
    cards: {
      teacher: AdminGroupClassTeacher;
      enrolledStudents: {
        value: number;
        label: string;
      };
      totalRevenue: {
        value: number;
        label: string;
      };
    };
    lessons: AdminGroupClassLesson[];
    enrolledStudents: AdminEnrolledStudent[];
    resources: any[];
    filters: {
      search: string | null;
    };
    meta: AdminGroupClassMeta;
  };
}

// Request parameters
export interface GetAdminGroupClassesParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
  teacherId?: string;
}

export interface GetAdminGroupClassDetailsParams {
  courseId: string;
  page?: number;
  limit?: number;
  search?: string;
}

export interface DeleteGroupClassResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    title: string;
  };
}

export interface RemoveStudentFromGroupClassResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    courseId: string;
    studentId: string;
  };
}
