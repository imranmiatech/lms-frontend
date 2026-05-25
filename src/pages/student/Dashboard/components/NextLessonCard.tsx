import React from "react";
import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import LessonCard from "../../components/LessonCard";

export default function NextLessonCard() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-[#121417]">Next Lesson</h2>
        <button className="text-sm font-medium text-[#f97316] hover:underline">
          View all
        </button>
      </div>

      <LessonCard
        image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop"
        title="JavaScript Advanced Concepts"
        mentor="David Chen"
        status="Upcoming"
        date="Today, 3:00 pm"
        duration="60 min"
        cardClassName="bg-[#EBF4EE] border-[#EAF0EE]"
        actionButton={
          <Button className="w-full sm:w-auto bg-[#4B6B5F] hover:bg-[#3D574D] text-white rounded-xl px-6 py-5 flex items-center gap-2 shadow-sm font-medium transition-colors">
            <Video size={18} strokeWidth={2.5} />
            Join
          </Button>
        }
      />
    </div>
  );
}
