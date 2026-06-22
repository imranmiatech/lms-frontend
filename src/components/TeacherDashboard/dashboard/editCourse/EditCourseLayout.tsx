// EditCourseLayout.tsx
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import CourseStepper from "../createCourse/CourseStepper";
import { useGetTutorCourseByIdQuery } from "@/redux/features/TeacherDashApi/Createcourse/courseApi";
import { useAppDispatch } from "@/redux/hooks/redux-hook";
import {
  updateBasicInfo,
  updateCurriculums,
  updateSchedule,
  updatePricing,
  setCourseId,
} from "@/redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import type { CurriculumItem } from "@/redux/features/TeacherDashApi/Createcourse/courseTypes";

const EditCourseLayout: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    data: courseData,
    isLoading,
    error,
  } = useGetTutorCourseByIdQuery(courseId || "", { skip: !courseId });

  useEffect(() => {
    if (courseData?.data) {
      const course = courseData.data;

      // Convert curriculum items if they exist
      const curriculumItems: CurriculumItem[] = (
        course.curriculumItems?.length
          ? course.curriculumItems
          : (course.curriculums || []).map((title: string, index: number) => ({
              id: `temp-${index}`,
              courseId: course.id,
              title,
              date: "",
              time: "",
            }))
      ).map((item: CurriculumItem) => ({
        id: item.id || `temp-${item.title}`,
        courseId: item.courseId || course.id,
        title: item.title || "",
        date: item.date || "",
        time: item.time || "",
      }));

      // Populate form with existing course data
      dispatch(
        updateBasicInfo({
          title: course.title || "",
          category: course.category || "",
          description: course.description || "",
          extraInfos: course.extraInfos || [],
          topics: course.topics || [],
          requirement: course.requirement || "",
          image: course.image || "",
        }),
      );

      dispatch(updateCurriculums(curriculumItems));

      dispatch(
        updateSchedule({
          startDate: course.startDate || "",
          time: course.time || "",
          timeZone: course.timeZone || "",
          classDuration: course.classDuration || 1,
          language: course.language || "",
          courseDuration: course.courseDuration || 1,
        }),
      );

      dispatch(
        updatePricing({
          pricePerStudent: course.pricePerStudent || 0,
          minStudent: course.minStudent || 1,
          maxStudent: course.maxStudent || 1,
          enrollmentDeadline: course.enrollmentDeadline || "",
        }),
      );

      // Set the course ID for PATCH operations
      dispatch(setCourseId(course.id));
    }
  }, [courseData, dispatch]);

  if (!courseId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-600">Course ID not found</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading course...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-600">Failed to load course</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900 leading-tight">
          Edit Course
        </h1>
        <p className="text-[12px] sm:text-sm text-gray-500 mt-1">
          Update your course details
        </p>
      </div>

      <div className="w-full 2xl:w-[1070px] bg-white rounded-2xl border border-gray-200 px-3 py-4 sm:px-6 sm:py-5 mb-6">
        <CourseStepper />
      </div>

      <div className="w-full 2xl:w-[1070px]">
        <Outlet />
      </div>
    </div>
  );
};

export default EditCourseLayout;
