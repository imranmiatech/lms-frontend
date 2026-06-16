import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UpcomingLessons from "./components/UpcomingLessons";
import CompletedLessons from "./components/CompletedLessons";
import CancelledLessons from "./components/CancelledLessons";
import { useGetStudentLessonsQuery } from "@/redux/features/studentDashboard/lessons/lessonApi";

export default function MyLessonPage() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const { data: response, isLoading } = useGetStudentLessonsQuery({ status: activeTab });

  const tabsCounts = response?.data?.tabs || {
    upcoming: 0,
    completed: 0,
    cancelled: 0,
  };

  const lessons = response?.data?.lessons || [];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-[#111827] mb-2">
          My Lesson
        </h1>
        <p className="text-[#6B7280] text-sm">
          Manage your upcoming and past lessons
        </p>
      </div>

      <Tabs 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="w-full flex-1 flex flex-col"
      >
        <TabsList className="bg-transparent border-b border-gray-200 w-full justify-start rounded-none p-0 h-auto gap-8 mb-8">
          <TabsTrigger
            value="upcoming"
            className="flex-none border-0 border-b-2 border-transparent data-[state=active]:border-b-[#185D4B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#0E3128] rounded-none px-1 py-3 -mb-[1px] text-[#8C94A3] font-medium text-[15px] outline-none focus-visible:ring-0"
          >
            Upcoming ({tabsCounts.upcoming})
          </TabsTrigger>
          <TabsTrigger
            value="completed"
            className="flex-none border-0 border-b-2 border-transparent data-[state=active]:border-b-[#185D4B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#0E3128] rounded-none px-1 py-3 -mb-[1px] text-[#8C94A3] font-medium text-[15px] outline-none focus-visible:ring-0"
          >
            Completed ({tabsCounts.completed})
          </TabsTrigger>
          <TabsTrigger
            value="cancelled"
            className="flex-none border-0 border-b-2 border-transparent data-[state=active]:border-b-[#185D4B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#0E3128] rounded-none px-1 py-3 -mb-[1px] text-[#8C94A3] font-medium text-[15px] outline-none focus-visible:ring-0"
          >
            Cancelled ({tabsCounts.cancelled})
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 w-full">
          <TabsContent value="upcoming" className="mt-0 outline-none w-full">
            <UpcomingLessons lessons={activeTab === "upcoming" ? lessons : []} isLoading={isLoading} />
          </TabsContent>

          <TabsContent value="completed" className="mt-0 outline-none w-full">
            <CompletedLessons lessons={activeTab === "completed" ? lessons : []} isLoading={isLoading} />
          </TabsContent>

          <TabsContent value="cancelled" className="mt-0 outline-none w-full">
            <CancelledLessons lessons={activeTab === "cancelled" ? lessons : []} isLoading={isLoading} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
