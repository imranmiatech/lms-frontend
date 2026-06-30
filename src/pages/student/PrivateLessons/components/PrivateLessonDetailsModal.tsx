import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { format } from "date-fns";
import {
  CalendarDays,
  Clock,
  Video,
  UserCircle2
} from "lucide-react";
import type { StudentPrivateLesson } from "@/redux/features/studentDashboard/privateLessons/privateLessonsTypes";

interface PrivateLessonDetailsModalProps {
  lesson: StudentPrivateLesson | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PrivateLessonDetailsModal({
  lesson,
  open,
  onOpenChange,
}: PrivateLessonDetailsModalProps) {
  if (!lesson) return null;

  const formatDate = (iso: string) => {
    try {
      return format(new Date(iso), "MMMM d, yyyy");
    } catch {
      return "—";
    }
  };

  const formatTime = (startsAt: string, endsAt?: string) => {
    try {
      const start = format(new Date(startsAt), "h:mm a");
      if (!endsAt) return start;
      const end = format(new Date(endsAt), "h:mm a");
      return `${start} - ${end}`;
    } catch {
      return "—";
    }
  };

  const statusColors = {
    live: "bg-red-50 text-red-600 border-red-200",
    upcoming: "bg-blue-50 text-blue-600 border-blue-200",
    completed: "bg-emerald-50 text-emerald-600 border-emerald-200",
    cancelled: "bg-gray-50 text-gray-600 border-gray-200",
    pending: "bg-amber-50 text-amber-600 border-amber-200",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-white rounded-2xl border-0 shadow-2xl">
        <DialogHeader className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 relative">
          <div className="flex items-center justify-between pr-8">
            <DialogTitle className="text-xl font-semibold text-gray-900">
              Lesson Details
            </DialogTitle>
            <span
              className={`px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-full border ${
                statusColors[lesson.status]
              }`}
            >
              {lesson.status}
            </span>
          </div>
        </DialogHeader>

        <div className="px-6 py-6 space-y-6">
          {/* Tutor Info */}
          <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
            {lesson.tutor?.image ? (
              <img
                src={lesson.tutor.image}
                alt={lesson.tutor.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-[#EAF4EF] text-[#185D4B] flex items-center justify-center border-2 border-white shadow-sm">
                <UserCircle2 size={28} strokeWidth={1.5} />
              </div>
            )}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {lesson.tutor?.name || "Unknown Tutor"}
              </h3>
              <p className="text-sm text-gray-500">
                {lesson.tutor?.email || "No email provided"}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500 mb-2">
                <CalendarDays size={16} />
                <span className="text-xs font-medium uppercase tracking-wider">Date</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {lesson.dateTime?.startsAt ? formatDate(lesson.dateTime.startsAt) : "—"}
              </p>
            </div>

            <div className="space-y-1 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500 mb-2">
                <Clock size={16} />
                <span className="text-xs font-medium uppercase tracking-wider">Time</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {lesson.dateTime?.startsAt ? formatTime(lesson.dateTime.startsAt, lesson.dateTime.endsAt) : "—"}
              </p>
            </div>

            <div className="space-y-1 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500 mb-2">
                <Video size={16} />
                <span className="text-xs font-medium uppercase tracking-wider">Duration</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {lesson.duration?.label || (lesson.duration?.minutes ? `${lesson.duration.minutes} min` : "—")}
              </p>
            </div>

            <div className="space-y-1 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500 mb-2">
                <span className="text-green-600 font-bold leading-none">€</span>
                <span className="text-xs font-medium uppercase tracking-wider">Cost</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {lesson.currency?.toUpperCase() || "EUR"} {lesson.amount?.toFixed(2) || "0.00"}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
