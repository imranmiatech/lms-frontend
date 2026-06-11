// src/redux/features/course/courseUtils.ts

import { Course, UICourse } from "./courseTypes";

// Convert API Course to UI Course format
export const transformToUICourse = (apiCourse: Course): UICourse => {
  // Format start date for display
  const startDateObj = new Date(apiCourse.startDate);
  const formattedStartDate = startDateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Calculate duration in weeks (assuming courseDuration is in weeks)
  const durationWeeks = apiCourse.courseDuration;

  // Create schedule string from time and timeZone
  const schedule = `${apiCourse.time} ${apiCourse.timeZone}`;

  // Calculate enrolled count (use provided or default to 0)
  const enrolled = apiCourse.enrolledStudentCount || 0;

  // Get instructor name from tutor object
  const instructor = apiCourse.tutor?.fullName || "Instructor";

  // Get rating from tutor profile
  const rating = apiCourse.tutor?.profile?.averageRating || 0;

  // Create features from extraInfos
  const features = apiCourse.extraInfos || [];

  return {
    ...apiCourse,
    instructor,
    rating,
    starts: formattedStartDate,
    duration: `${durationWeeks} weeks`,
    durationWeeks,
    enrolled,
    capacity: apiCourse.maxStudent,
    price: apiCourse.pricePerStudent,
    timeSlot: `${apiCourse.time} ${apiCourse.timeZone}`,
    durationMin: `${apiCourse.classDuration} hours`,
    schedule,
    language: apiCourse.language,
    features,
    imageUrl: apiCourse.image,
  };
};

// Transform array of API Courses to UI Courses
export const transformToUICourses = (apiCourses: Course[]): UICourse[] => {
  return apiCourses.map(transformToUICourse);
};

// Filter courses based on subject and search term
export const filterCourses = (
  courses: UICourse[],
  searchTerm: string,
  selectedSubject: string,
): UICourse[] => {
  let filtered = [...courses];

  if (selectedSubject !== "All") {
    filtered = filtered.filter((course) => course.category === selectedSubject);
  }

  if (searchTerm.trim()) {
    const query = searchTerm.toLowerCase();
    filtered = filtered.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query),
    );
  }

  return filtered;
};

// Sort courses based on sort option
export const sortCourses = (
  courses: UICourse[],
  sortOption: string,
): UICourse[] => {
  const sorted = [...courses];
  const now = new Date();

  switch (sortOption) {
    case "starting-soon":
      return sorted.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
      );

    case "this-week": {
      const weekFromNow = new Date(now);
      weekFromNow.setDate(now.getDate() + 7);

      return sorted.sort((a, b) => {
        const aInWeek = new Date(a.startDate) <= weekFromNow ? 0 : 1;
        const bInWeek = new Date(b.startDate) <= weekFromNow ? 0 : 1;
        if (aInWeek !== bInWeek) return aInWeek - bInWeek;
        return (
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        );
      });
    }

    case "this-month": {
      const monthFromNow = new Date(now);
      monthFromNow.setMonth(now.getMonth() + 1);

      return sorted.sort((a, b) => {
        const aInMonth = new Date(a.startDate) <= monthFromNow ? 0 : 1;
        const bInMonth = new Date(b.startDate) <= monthFromNow ? 0 : 1;
        if (aInMonth !== bInMonth) return aInMonth - bInMonth;
        return (
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        );
      });
    }

    case "all-upcoming":
    default:
      return sorted.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
      );
  }
};
