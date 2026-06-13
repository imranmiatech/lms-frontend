// courseSteps.ts
export interface CourseStep {
    id: number;
    label: string;
    path: string;
}

export const COURSE_STEPS: CourseStep[] = [
    { id: 1, label: "Basic Info", path: "/teacher/create-course/basic-info" },
    { id: 2, label: "Lessons", path: "/teacher/create-course/lessons" },
    { id: 3, label: "Schedule", path: "/teacher/create-course/schedule" },
    {
        id: 4,
        label: "Pricing & Capacity",
        path: "/teacher/create-course/pricing-capacity",
    },
    { id: 5, label: "Publish", path: "/teacher/create-course/publish" },
];