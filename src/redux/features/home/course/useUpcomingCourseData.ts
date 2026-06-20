// src/redux/features/course/useUpcomingCourseData.ts

import { useState, useMemo } from "react";
import {
  useGetUpcomingCoursesQuery,
  useCreateCheckoutCourseSessionMutation,
} from "./courseApi";
import {
  transformToUICourses,
  filterCourses,
  sortCourses,
} from "./courseUtils";
import { SubjectFilter, SortOption } from "./courseTypes";

interface UseCourseDataOptions {
  initialSearchTerm?: string;
  initialSubject?: SubjectFilter;
  initialSort?: SortOption;
}

export const useUpcomingCourseData = (options?: UseCourseDataOptions) => {
  const {
    initialSearchTerm = "",
    initialSubject = "All",
    initialSort = "starting-soon",
  } = options || {};

  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedSubject, setSelectedSubject] =
    useState<SubjectFilter>(initialSubject);
  const [selectedSort, setSelectedSort] = useState<SortOption>(initialSort);
  const [enrolledCourseIds, _setEnrolledCourseIds] = useState<string[]>([]);

  // Fetch UPCOMING courses from API
  const {
    data: upcomingCoursesData,
    isLoading: isLoadingCourses,
    isError: isCoursesError,
    error: coursesError,
    refetch: refetchCourses,
  } = useGetUpcomingCoursesQuery();

  // Transform API data to UI format
  const uiCourses = useMemo(() => {
    if (!upcomingCoursesData?.data) return [];
    return transformToUICourses(upcomingCoursesData.data);
  }, [upcomingCoursesData?.data]);

  // Create checkout session mutation
  const [createCheckoutSession, { isLoading: isEnrolling }] =
    useCreateCheckoutCourseSessionMutation();

  // Filter and sort courses
  const processedCourses = useMemo(() => {
    let filtered = filterCourses(uiCourses, searchTerm, selectedSubject);
    filtered = sortCourses(filtered, selectedSort);
    return filtered;
  }, [uiCourses, searchTerm, selectedSubject, selectedSort]);

  // Handle enrollment
  const handleEnroll = async (
    courseId: string,
    _name: string,
    _email: string,
  ) => {
    try {
      const result = await createCheckoutSession({ courseId }).unwrap();
      if (result.success && result.data?.url) {
        window.location.href = result.data.url;
        return { success: true, message: result.message };
      }
      return {
        success: false,
        message: result.message || "Checkout session creation failed",
      };
    } catch (error: any) {
      console.error("Payment session creation error:", error);
      return {
        success: false,
        message: error?.data?.message || "Failed to initiate payment",
      };
    }
  };

  // Check if user is enrolled in a course
  const isEnrolled = (courseId: string) => {
    return enrolledCourseIds.includes(courseId);
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedSubject("All");
    setSelectedSort("starting-soon");
  };

  return {
    // Data
    courses: processedCourses,
    allCourses: uiCourses,
    isLoading: isLoadingCourses,
    isError: isCoursesError,
    error: coursesError,
    isEnrolling,

    // State
    searchTerm,
    selectedSubject,
    selectedSort,
    enrolledCourseIds,

    // Setters
    setSearchTerm,
    setSelectedSubject,
    setSelectedSort,

    // Actions
    handleEnroll,
    isEnrolled,
    resetFilters,
    refetchCourses,
  };
};
