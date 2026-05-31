import React from "react";
import { Outlet } from "react-router-dom";
import CourseStepper from "./CourseStepper";

const CreateCourseLayout: React.FC = () => (
  // মোবাইলে প্যাডিং একটু কমানো হয়েছে (p-4), বড় স্ক্রিনে p-8
  <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
    <div className="mb-6">
      {/* 
          text-xl: মোবাইল বা সবচাইতে ছোট ডিভাইসের জন্য
          sm:text-2xl: ছোট ট্যাবলেট বা বড় মোবাইলের জন্য
          md:text-3xl: মাঝারি স্ক্রিনের জন্য
          lg:text-4xl: বড় স্ক্রিনের জন্য (Desktop/Laptop)
      */}
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
        Create New Course
      </h1>

      {/* 
          text-[11px]: মোবাইল স্ক্রিনে খুব ছোট টেক্সট
          sm:text-xs: স্মল স্ক্রিন
          md:text-sm: মাঝারি স্ক্রিন
          lg:text-base: বড় স্ক্রিন
      */}
      <p className="text-[12px] sm:text-sm md:text-base text-gray-500 mt-1">
        Launch a new group learning experience
      </p>
    </div>

    {/* Stepper Container: মোবাইলে প্যাডিং কিছুটা কমানো হয়েছে */}
    <div className="bg-white rounded-2xl border border-gray-200 px-3 py-4 sm:px-6 sm:py-5 mb-6">
      <CourseStepper />
    </div>

    {/* Content Area */}
    <div className="max-w-7xl mx-auto">
      <Outlet />
    </div>
  </div>
);

export default CreateCourseLayout;
