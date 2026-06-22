// redux/features/TeacherDashApi/Dashboard/dashboardTypes.ts

export interface WelcomeData {
    tutorId: string;
    name: string;
    image: string | null;
}

export interface TodaysLessons {
    count: number;
    changeFromYesterday: number;
}

export interface WeeklyRevenue {
    amount: number;
    changePercentage: number;
}

export interface ActiveCourses {
    count: number;
}

export interface TotalStudents {
    count: number;
    changeThisMonth: number;
}

export interface CardsData {
    todaysLessons: TodaysLessons;
    weeklyRevenue: WeeklyRevenue;
    activeCourses: ActiveCourses;
    totalStudents: TotalStudents;
}

export interface UpcomingLesson {
    id: string;
    courseId: string;
    courseTitle: string;
    title: string;
    date: string;
    time: string;
    status: "upcoming" | "ongoing" | "completed" | "cancelled";
}

export interface WeeklyLesson {
    day: string;
    private: number;
    group: number;
    total: number;
}

export interface RevenuePoint {
    month: string;
    amount: number;
}

export interface RevenueOverview {
    period: string;
    data: RevenuePoint[];
}

// Updated to match real swagger response
export interface RecentActivity {
    id: string;
    type: string;
    title: string;
    description: string;   // was "subtitle" before — now matches API
    createdAt: string;
    targetUrl: string | null;
    timeAgo: string;       // was "time" before — now matches API
}

export interface TutorHomeDashboard {
    welcome: WelcomeData;
    cards: CardsData;
    upcomingLessons: UpcomingLesson[];
    weeklyLessons: WeeklyLesson[];
    revenueOverview: RevenueOverview;
    recentActivity: RecentActivity[];
}

// API response wrapper
export interface ApiResponse<T> {
    success: boolean;
    data: T;
}