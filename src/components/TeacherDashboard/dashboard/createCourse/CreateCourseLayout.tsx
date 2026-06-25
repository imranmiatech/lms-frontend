import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import CourseStepper from "./CourseStepper";
import { useAppDispatch } from "../../../../redux/hooks/redux-hook";
import { resetCourseForm } from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";

const CreateCourseLayout: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(resetCourseForm());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900 leading-tight">
          Create New Course
        </h1>
        <p className="text-[12px] sm:text-sm text-gray-500 mt-1">
          Launch a new group learning experience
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

export default CreateCourseLayout;
