import { BookOpen, DollarSign, LayoutGrid, Users, LucideProps } from "lucide-react";
import { ElementType } from "react";

export interface StatItem {
    id: string;
    label: string;
    value: string;
    change: string;
    icon: ElementType<LucideProps>;
    iconBg: string;
    iconColor: string;
}

export interface UpcomingLesson {
    id: string;
    title: string;
    datetime: string;
    status: string;
    thumbnail: string;
}

export interface RecentActivity {
    id: string;
    title: string;
    subtitle: string;
    time: string;
}

export interface WeeklyData {
    day: string;
    private: number;
    group: number;
}

export interface RevenuePoint {
    month: string;
    value: number;
}

export const statsData: StatItem[] = [
    {
        id: "1",
        label: "Today's Lessons",
        value: "4",
        change: "+1 from yesterday",
        icon: BookOpen,
        iconBg: "bg-blue-100",
        iconColor: "text-blue-500",
    },
    {
        id: "2",
        label: "Weekly Revenue",
        value: "$3,240",
        change: "+18% this week",
        icon: DollarSign,
        iconBg: "bg-green-100",
        iconColor: "text-green-600",
    },
    {
        id: "3",
        label: "Active Courses",
        value: "8",
        change: "",
        icon: LayoutGrid,
        iconBg: "bg-purple-100",
        iconColor: "text-purple-500",
    },
    {
        id: "4",
        label: "Total Students",
        value: "328",
        change: "+12 this month",
        icon: Users,
        iconBg: "bg-yellow-100",
        iconColor: "text-yellow-500",
    },
];

export const upcomingLessons: UpcomingLesson[] = [
    {
        id: "1",
        title: "Pai Solution of math",
        datetime: "Today, 2026 at 2:00 PM",
        status: "Up coming",
        thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=64&h=64&fit=crop",
    },
    {
        id: "2",
        title: "Divided solution",
        datetime: "Tomorrow, 2026 at 4:00 PM",
        status: "Up coming",
        thumbnail: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=64&h=64&fit=crop",
    },
    {
        id: "3",
        title: "Mathematics make easy",
        datetime: "Jun 27, 2026 at 2:00 PM",
        status: "Up coming",
        thumbnail: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=64&h=64&fit=crop",
    },
];

export const recentActivities: RecentActivity[] = [
    {
        id: "1",
        title: "Completed lesson",
        subtitle: "JavaScript Advanced Concepts",
        time: "2 h ago",
    },
    {
        id: "2",
        title: "Left a review",
        subtitle: "David Chen – 5 stars",
        time: "3 h ago",
    },
    {
        id: "3",
        title: "Booked lesson",
        subtitle: "Spanish Conversation with Emma Wilson",
        time: "1 d ago",
    },
];

export const weeklyData: WeeklyData[] = [
    { day: "Mon", private: 2, group: 1 },
    { day: "Tue", private: 3, group: 2 },
    { day: "Wed", private: 1, group: 4 },
    { day: "Thu", private: 6, group: 3 },
    { day: "Fri", private: 4, group: 3 },
    { day: "Sat", private: 2, group: 1 },
    { day: "Sun", private: 1, group: 1 },
];

export const revenueData: RevenuePoint[] = [
    { month: "Jan", value: 7500 },
    { month: "Feb", value: 8200 },
    { month: "Mar", value: 7800 },
    { month: "Apr", value: 9500 },
    { month: "May", value: 11000 },
    { month: "Jun", value: 13800 },
];