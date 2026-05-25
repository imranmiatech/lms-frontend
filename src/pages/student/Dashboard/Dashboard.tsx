import React from "react";
import WelcomeBanner from "./components/WelcomeBanner";
import StatCards from "./components/StatCards";

export default function StudentDashboardPage() {
  // Mock data - in a real app, this would come from an API/Redux
  const user = {
    name: "Turjo",
  };

  return (
    <div className="w-full">
      {/* 1. Top Banner */}
      <WelcomeBanner name={user.name} />

      {/* 2. Stats Row */}
      <StatCards />

      {/* Grid for Next Lesson, Today's Schedule, and Learning Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="flex flex-col gap-8">
          {/* Next Lesson Section Placeholder */}
          <div className="h-48 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-500">
            Next Lesson Component
          </div>

          {/* Today's Schedule Section Placeholder */}
          <div className="h-64 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-500">
            Today's Schedule Component
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {/* Learning Progress Section Placeholder */}
          <div className="h-full border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-500">
            Learning Progress Component
          </div>
        </div>
      </div>

      {/* Recent Activity Section Placeholder */}
      <div className="h-64 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-500 mb-8">
        Recent Activity Component
      </div>
    </div>
  );
}
