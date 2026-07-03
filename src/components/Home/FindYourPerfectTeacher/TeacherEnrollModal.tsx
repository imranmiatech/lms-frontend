// src/components/Home/FindYourPerfectTeacher/TeacherEnrollModal.tsx
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Calendar,
  Clock,
  BadgeCheck,
  MapPin,
  Loader2,
} from "lucide-react";
import {
  useGetTutorByDateQuery,
  useGetTutorByIdQuery,
  useCreateCheckoutSessionMutation,
} from "@/redux/features/home/teacher/tutorsApi";
import type { PrivateBookingFreeSlot } from "@/redux/features/home/teacher/teacher.types";
import { NormalizedTeacher } from "@/redux/features/home/teacher/teacherHelpers";
import { toast } from "sonner";

interface TeacherEnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  teacher: NormalizedTeacher;
}

type BookingSlot = {
  value: string;
  label: string;
  scheduledTime: string;
};

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const DURATION_OPTIONS = [60, 120, 180, 240];

const parseTimeToMinutes = (time?: string) => {
  if (!time) return null;
  const trimmed = time.trim();
  const asDate = new Date(trimmed);
  if (!Number.isNaN(asDate.getTime()) && /[tT]|\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return asDate.getHours() * 60 + asDate.getMinutes();
  }

  const match = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2] || "0");
  const meridiem = match[3]?.toLowerCase();
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;
  let normalizedHours = hours;
  if (meridiem === "pm" && normalizedHours < 12) normalizedHours += 12;
  if (meridiem === "am" && normalizedHours === 12) normalizedHours = 0;
  return normalizedHours * 60 + minutes;
};

const formatMinutesAsTime = (minutesOfDay: number) => {
  const hours24 = Math.floor(minutesOfDay / 60);
  const minutes = minutesOfDay % 60;
  const suffix = hours24 >= 12 ? "pm" : "am";
  const hours12 = hours24 % 12 || 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

const getFreeSlotsFromTeacher = (teacherData: any): PrivateBookingFreeSlot[] =>
  teacherData?.privateBookingAvailability?.availabilityForDate?.windows?.flatMap(
    (window: { freeSlots?: PrivateBookingFreeSlot[] }) =>
      window.freeSlots || [],
  ) || [];

const buildTimeOptionsFromFreeSlots = (
  freeSlots: PrivateBookingFreeSlot[],
  durationMinutes: number,
): BookingSlot[] => {
  const options = freeSlots.flatMap((freeSlot) => {
    const startMinutes = parseTimeToMinutes(freeSlot.startsAt);
    const endMinutes = parseTimeToMinutes(freeSlot.endsAt);
    if (startMinutes === null || endMinutes === null) return [];

    const slotOptions: BookingSlot[] = [];
    for (
      let current = startMinutes;
      current + durationMinutes <= endMinutes;
      current += 60
    ) {
      const scheduledTime = formatMinutesAsTime(current);
      slotOptions.push({
        value: scheduledTime,
        label: scheduledTime,
        scheduledTime,
      });
    }
    return slotOptions;
  });

  return Array.from(
    new Map(options.map((option) => [option.value, option])).values(),
  );
};

export default function TeacherEnrollModal({
  isOpen,
  onClose,
  teacher,
}: TeacherEnrollModalProps) {
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlotValue, setSelectedSlotValue] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: teacherData } = useGetTutorByIdQuery(teacher.id, {
    skip: !isOpen,
  });
  const { data: datedTeacherData, isFetching: isFetchingDateAvailability } =
    useGetTutorByDateQuery(
      { id: teacher.id, date: selectedDate },
      { skip: !isOpen || !selectedDate },
    );
  const [createCheckoutSession] = useCreateCheckoutSessionMutation();

  const bookingTeacherData = datedTeacherData || teacherData;
  const freeSlots = useMemo(
    () => getFreeSlotsFromTeacher(bookingTeacherData),
    [bookingTeacherData],
  );
  const bookingSlots = useMemo(
    () => buildTimeOptionsFromFreeSlots(freeSlots, durationMinutes),
    [durationMinutes, freeSlots],
  );
  const selectedSlot =
    bookingSlots.find((slot) => slot.value === selectedSlotValue) || null;

  useEffect(() => {
    const nextAvailable =
      teacherData?.privateBookingAvailability?.nextAvailable?.date;
    if (!selectedDate && nextAvailable) {
      setSelectedDate(nextAvailable);
    }
  }, [selectedDate, teacherData, isOpen]);

  useEffect(() => {
    if (!bookingSlots.some((slot) => slot.value === selectedSlotValue)) {
      setSelectedSlotValue(bookingSlots[0]?.value ?? "");
    }
  }, [bookingSlots, selectedSlotValue]);

  // Lock scroll on open and prevent layout shifts/shakes
  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isOpen]);

  if (!isOpen || typeof window === "undefined") return null;

  const location =
    [teacher.city, teacher.country].filter(Boolean).join(", ") ||
    "Location not specified";

  const totalPrice = teacher.price * (durationMinutes / 60);

  const handleBookLesson = async () => {
    if (!teacher.id) {
      toast.error("Teacher ID not found");
      return;
    }

    if (!selectedSlot) {
      toast.error("Please select an available date and time");
      return;
    }

    setIsProcessing(true);
    try {
      const response = await createCheckoutSession({
        tutorId: teacher.id,
        scheduledDate: selectedDate,
        scheduledTime: selectedSlot.scheduledTime,
        durationMinutes,
      }).unwrap();

      if (response.success && response.data?.url) {
        // Redirect to Stripe Checkout
        window.location.href = response.data.url;
      } else {
        toast.error(response.message || "Failed to create checkout session");
      }
    } catch (error: any) {
      console.error("Payment error:", error);
      toast.error(
        error?.data?.message || "Something went wrong. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/45 backdrop-blur-md p-4 transition-all duration-300">
      <div className="bg-white w-full max-w-xl rounded-[24px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)] relative border border-gray-100/50 max-h-[92vh] overflow-y-auto">
        
        {/* Top Header Card Info */}
        <div className="flex gap-4 items-start mb-6">
          {teacher.image ? (
            <img
              src={teacher.image}
              alt={teacher.name}
              className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-gray-100 shadow-sm"
            />
          ) : (
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-700 text-3xl font-bold shrink-0 shadow-sm">
              {teacher.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-2xl text-[#061A14] flex items-center gap-1.5 leading-tight">
              {teacher.name}
              <BadgeCheck className="w-5 h-5 text-[#1D9BF0] fill-[#1D9BF0] shrink-0" stroke="white" strokeWidth={2} />
            </h3>
            <p className="text-[#E68A45] font-semibold text-sm mt-1">
              {teacher.subject} Specialist
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-gray-500 text-xs font-semibold">
              <span className="flex items-center gap-1">
                <Calendar size={14} className="text-gray-400" />
                {selectedDate || "Select Date"}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} className="text-gray-400" />
                {durationMinutes} min
              </span>
            </div>
          </div>
        </div>

        {/* Details Table List */}
        <div className="border-t border-b border-gray-100 py-4 my-5 space-y-2 text-xs font-semibold text-gray-600">
          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Experience</span>
            <span className="text-gray-800">{teacher.experience}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Languages</span>
            <span className="text-gray-800">{teacher.language.slice(0, 3).join(", ") || "Not specified"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Lessons Completed</span>
            <span className="text-gray-800">{teacher.lessons} lessons</span>
          </div>
          {location && (
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Location</span>
              <span className="flex items-center gap-1 text-gray-800">
                <MapPin size={12} className="text-orange-500 shrink-0" />
                {location}
              </span>
            </div>
          )}
        </div>

        {/* Modal Controls */}
        <div className="space-y-5">
          
          {/* Duration Selector */}
          <div>
            <label className="text-gray-700 text-xs font-bold uppercase tracking-wider block mb-2">
              Select Session Duration
            </label>
            <div className="grid grid-cols-4 gap-2">
              {DURATION_OPTIONS.map((minutes) => (
                <button
                  key={minutes}
                  onClick={() => setDurationMinutes(minutes)}
                  className={`py-2.5 rounded-xl border-2 font-bold text-xs transition-all duration-200 cursor-pointer ${
                    durationMinutes === minutes
                      ? "border-[#0B2117] bg-[#0B2117] text-white shadow-md shadow-[#0B2117]/10"
                      : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50 bg-white"
                  }`}
                >
                  {minutes / 60}h
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time Picker */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="dialog-lesson-date"
                className="text-gray-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2"
              >
                <Calendar size={13} className="text-[#0B2117]" />
                Select Date
              </label>
              <input
                id="dialog-lesson-date"
                type="date"
                value={selectedDate}
                min={toDateInputValue(new Date())}
                onChange={(event) => setSelectedDate(event.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-800 font-semibold outline-none transition focus:border-[#0B2117] focus:bg-white cursor-pointer"
              />
            </div>

            <div className="relative">
              <label
                htmlFor="dialog-lesson-time"
                className="text-gray-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2"
              >
                <Clock size={13} className="text-[#0B2117]" />
                Available Time
              </label>
              <div className="relative">
                <select
                  id="dialog-lesson-time"
                  value={selectedSlotValue}
                  onChange={(event) => setSelectedSlotValue(event.target.value)}
                  disabled={
                    !selectedDate ||
                    isFetchingDateAvailability ||
                    bookingSlots.length === 0
                  }
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-800 font-semibold outline-none transition focus:border-[#0B2117] focus:bg-white disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 cursor-pointer appearance-none pr-8"
                >
                  {isFetchingDateAvailability ? (
                    <option value="">Loading...</option>
                  ) : bookingSlots.length > 0 ? (
                    bookingSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))
                  ) : (
                    <option value="">No slots</option>
                  )}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Block */}
        <div className="flex justify-between items-end mt-6 pt-4 border-t border-gray-100">
          <span className="text-gray-800 text-sm font-bold">Total:</span>
          <div className="text-right">
            <span className="text-[26px] font-black text-[#0B2117] block leading-none">
              €{totalPrice}
            </span>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider block mt-1">
              booking fee
            </span>
          </div>
        </div>
        {/* Action Buttons */}
        <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-1/2 border border-gray-300 rounded-xl py-3 text-center text-sm font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleBookLesson}
            disabled={isProcessing || isFetchingDateAvailability || !selectedSlot}
            className={`w-full sm:w-1/2 text-white py-3 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
              isProcessing || isFetchingDateAvailability || !selectedSlot
                ? "bg-gray-300 cursor-not-allowed text-gray-500"
                : "bg-[#0B2117] hover:bg-[#0A1A12] cursor-pointer"
            }`}
          >
            {isProcessing ? (
              <Loader2 className="animate-spin h-4 w-4" />
            ) : (
              "Book Lesson Confirm →"
            )}
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
