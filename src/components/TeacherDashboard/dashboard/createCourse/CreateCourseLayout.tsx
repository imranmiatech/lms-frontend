import React from "react";
import { Outlet } from "react-router-dom";
import CourseStepper from "./CourseStepper";

const CreateCourseLayout: React.FC = () => (
  <div className="min-h-screen bg-gray-50 p-6 md:p-8">
    <div className="mb-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
        Create New Course
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Launch a new group learning experience
      </p>
    </div>

    <div className="bg-white rounded-2xl border border-gray-200 px-6 py-5 mb-6">
      <CourseStepper />
    </div>

    <Outlet />
  </div>
);

export default CreateCourseLayout;
