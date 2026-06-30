import { Calendar, Clock, Download, Users, Video, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadDummyPDF } from "@/utils/dummyDownload";

export interface SessionInfo {
  title: string;
  date: string;
}

export interface ResourceInfo {
  name: string;
  url: string; // Used for download link
}

export interface GroupClassData {
  courseId: string;
  nextSessionId?: string;
  nextSessionTitle?: string;
  nextSessionCurriculumIndex?: number;
  image: string;
  title: string;
  instructor: string;
  studentsCount: number;
  nextSessionDate: string;
  nextSessionDuration: string;
  progressPercent: number;
  completedSessions: number;
  totalSessions: number;
  upcomingSessions: SessionInfo[];
  resources: ResourceInfo[];
  joinAvailable: boolean;
}

interface GroupClassCardProps {
  data: GroupClassData;
  onJoin: (data: GroupClassData) => void;
}

export default function GroupClassCard({ data, onJoin }: GroupClassCardProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 w-full mb-6">
      {/* Header Block */}
      <div className="bg-[#F8FAFC] rounded-[20px] p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full">
          {/* Thumbnail */}
          <div className="w-full sm:w-[180px] h-[110px] rounded-[16px] overflow-hidden shrink-0 bg-gray-100 flex items-center justify-center text-gray-400">
            {data.image ? (
              <img
                src={data.image}
                alt={data.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <BookOpen size={40} strokeWidth={1.5} />
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col flex-1">
            <h2 className="text-[22px] font-semibold text-[#111827] mb-1.5 leading-tight">
              {data.title}
            </h2>
            <p className="text-[15px] text-[#4B5563] mb-4">
              Instructor:{" "}
              <span className="text-[#f97316] font-medium">
                {data.instructor}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-5 text-[14px] text-[#4B5563]">
              <div className="flex items-center gap-2">
                <Users size={18} className="text-[#6B7280]" strokeWidth={2} />
                <span className="font-medium text-[#374151]">
                  {data.studentsCount} students
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar
                  size={18}
                  className="text-[#6B7280]"
                  strokeWidth={2}
                />
                <span className="font-medium text-[#374151]">
                  {data.nextSessionDate}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#6B7280]" strokeWidth={2} />
                <span className="font-medium text-[#374151]">
                  {data.nextSessionDuration}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Join Button */}
        <div className="shrink-0 w-full md:w-auto mt-4 md:mt-0">
          <Button 
            disabled={!data.joinAvailable}
            onClick={() => onJoin(data)}
            className={`w-full md:w-auto text-white rounded-xl px-7 py-6 flex items-center justify-center gap-2 font-medium text-[15px] transition-colors ${
              data.joinAvailable 
                ? "bg-[#0E3128] hover:bg-[#0a231c]" 
                : "bg-gray-400 opacity-70 cursor-not-allowed"
            }`}
          >
            <Video size={18} strokeWidth={2.5} />
            Join next session
          </Button>
        </div>
      </div>

      {/* Progress Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2 text-[15px]">
          <span className="font-medium text-[#111827]">Course Progress</span>
          <span className="font-medium text-[#6B7280]">
            {data.progressPercent}%
          </span>
        </div>

        {/* Progress Bar Container */}
        <div className="h-2 w-full bg-[#E5E7EB] rounded-full overflow-hidden mb-2">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0E3128] to-[#185D4B]"
            style={{ width: `${data.progressPercent}%` }}
          />
        </div>

        <p className="text-[13px] text-[#6B7280]">
          {data.completedSessions}/{data.totalSessions} Session Completed
        </p>
      </div>

      {/* Body Section (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Sessions Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] font-medium text-[#111827] mb-1">
            Upcoming Session
          </h3>
          <div className="flex flex-col gap-3">
            {data.upcomingSessions.map((session, index) => (
              <div
                key={index}
                className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-4 flex flex-col gap-1.5"
              >
                <span className="font-semibold text-[#111827] text-[15px]">
                  {session.title}
                </span>
                <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                  <Calendar size={14} strokeWidth={2} />
                  <span>{session.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Course Resources Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] font-medium text-[#111827] mb-1">
            Course Resources
          </h3>
          <div className="flex flex-col gap-3">
            {data.resources.map((resource, index) => (
              <div
                key={index}
                className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-4 flex items-center justify-between group"
              >
                <span className="font-medium text-[#4B5563] text-[15px]">
                  {resource.name}
                </span>
                <button
                  className="w-[34px] h-[34px] flex items-center justify-center rounded-lg bg-[#DDF9EF] text-[#0E3128] hover:bg-[#d1ebd7] transition-colors"
                  onClick={() => downloadDummyPDF(
                    resource.name,
                    "Course Resource - Braens Live Learning",
                    `Material: ${resource.name}`,
                    {
                      "Instructor": data.instructor,
                      "Subject": data.title,
                      "Downloaded On": new Date().toLocaleDateString()
                    }
                  )}
                >
                  <Download size={18} strokeWidth={2.5} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
