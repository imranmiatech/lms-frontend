import { Bell, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CreateCoursePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      {/* Top Navbar */}
      <header className="h-[72px] bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
        <h1 className="text-[20px] font-semibold text-gray-900">
          Create course
        </h1>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Bell size={20} className="text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-[40px] h-[40px] rounded-full overflow-hidden bg-gray-200">
              <img
                src="https://i.pravatar.cc/40?img=12"
                alt="Istiak Turjo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-gray-900 leading-tight">
                Istiak Turjo
              </span>
              <span className="text-[12px] text-gray-500 leading-tight">
                Student
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Welcome Banner */}
        <div className="bg-[#F3F4F6] rounded-2xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-xl overflow-hidden bg-orange-100 shrink-0">
              <img
                src="https://i.pravatar.cc/72?img=12"
                alt="Turjo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[26px] font-bold text-orange-500">
                Welcome back, Turjo!
              </h2>
              <p className="text-[14px] text-gray-500 mt-0.5">
                Ready to continue your learning journey?
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/teacher/create-course")}
            className="flex items-center gap-2 bg-[#1B2E2B] text-white px-5 py-3 rounded-xl text-[14px] font-semibold hover:bg-[#243d39] transition-colors"
          >
            Create Course <Plus size={16} />
          </button>
        </div>
      </main>
    </div>
  );
}
