// src/utils/teacherHelpers.ts

import { Teacher } from "./teacher.types";

export interface NormalizedTeacher {
  id: string;
  name: string;
  image: string | null;
  subject: string;
  description: string;
  price: number;
  experience: number | string;
  rating: number;
  lessons: number;
  language: string[];
  reviews: number;
  email: string;
  city: string | null;
  country: string | null;
  teachingSkills: string[];
  sessionDuration: number;
  videoUrl: string | null;
  averageRating: number | null;
  totalReviews: number;
  availability: any[];
}

export const normalizeTeacher = (teacher: any): NormalizedTeacher => {
  const profile = teacher?.profile || teacher || {};
  const user = teacher?.user || teacher || {};

  // Parse language expertise from string to array
  const languageField = profile.languageExpertise ?? "";
  const languageArray = languageField
    ? languageField
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean)
    : [];

  // Format experience display
  const experienceDisplay = profile.yearOfExperience
    ? `${profile.yearOfExperience} Years`
    : "N/A";

  return {
    id: teacher?.id || "",
    name: user.fullName || user.email || "Tutor",
    image: profile.avatarUrl || null,
    subject: profile.teachingCategory || "General",
    description: profile.bio || profile.aboutMe || "No description available",
    price: profile.pricePerHour || 0,
    experience: experienceDisplay,
    rating: profile.averageRating || 0,
    lessons: profile.completedCoursesCount || 0,
    language: languageArray,
    reviews: profile.totalReviews || 0,
    email: user.email || "",
    city: profile.city || null,
    country: profile.country || null,
    teachingSkills: profile.teachingSkills || [],
    sessionDuration: profile.sessionDuration || 60,
    videoUrl: profile.videoUrl || null,
    averageRating: profile.averageRating,
    totalReviews: profile.totalReviews,
    availability: teacher?.availability || [],
  };
};

export const getUniqueSubjects = (teachers: Teacher[]): string[] => {
  const subjects = teachers
    .map((t) => t.profile?.teachingCategory)
    .filter(Boolean) as string[];
  return ["All Subjects", ...new Set(subjects)];
};
