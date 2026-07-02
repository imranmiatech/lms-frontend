// src/pages/TeacherDetailsPage.tsx
import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import {
  Star,
  Play,
  BadgeCheck,
  GraduationCap,
  MapPin,
  BookOpen,
  Languages,
  ArrowLeft,
  Clock,
  Mail,
  Calendar,
} from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import {
  useGetTutorByDateQuery,
  useGetTutorByIdQuery,
  useCreateCheckoutSessionMutation,
} from "@/redux/features/home/teacher/tutorsApi";
import type { PrivateBookingFreeSlot } from "@/redux/features/home/teacher/teacher.types";
import { normalizeTeacher } from "@/redux/features/home/teacher/teacherHelpers";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import { useCreateConversationMutation } from "@/redux/features/chat/chatApi";
import { setActiveConversationId } from "@/redux/features/chat/chatSlice";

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

export default function TeacherDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const routerLocation = useLocation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [activeTab, setActiveTab] = useState(() => {
    const searchParams = new URLSearchParams(routerLocation.search);
    return searchParams.get("tab") === "reviews" ? "reviews" : "about";
  });
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlotValue, setSelectedSlotValue] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [visibleReviews, setVisibleReviews] = useState(5);

  const { data: teacherData, isLoading, isError } = useGetTutorByIdQuery(id!, {
    skip: !id,
  });
  const { data: datedTeacherData, isFetching: isFetchingDateAvailability } =
    useGetTutorByDateQuery(
      { id: id!, date: selectedDate },
      { skip: !id || !selectedDate },
    );
  const [createCheckoutSession] = useCreateCheckoutSessionMutation();
  const [createConversation, { isLoading: isCreatingConv }] = useCreateConversationMutation();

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
    const searchParams = new URLSearchParams(routerLocation.search);
    if (searchParams.get("tab") === "reviews") {
      setActiveTab("reviews");
    }
  }, [routerLocation.search]);

  useEffect(() => {
    const nextAvailable =
      teacherData?.privateBookingAvailability?.nextAvailable?.date;
    if (!selectedDate && nextAvailable) {
      setSelectedDate(nextAvailable);
    }
  }, [selectedDate, teacherData]);

  useEffect(() => {
    if (!bookingSlots.some((slot) => slot.value === selectedSlotValue)) {
      setSelectedSlotValue(bookingSlots[0]?.value ?? "");
    }
  }, [bookingSlots, selectedSlotValue]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f3f4f6] p-4 md:p-6 pt-24 md:pt-32">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-6 md:mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              <div className="order-2 lg:order-1 bg-white rounded-[24px] p-6 h-[600px]"></div>
              <div className="order-1 lg:order-2 lg:col-span-2 space-y-6">
                <div className="bg-white rounded-3xl h-[250px] md:h-[350px]"></div>
                <div className="bg-white rounded-3xl h-[400px]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !teacherData) {
    return (
      <div className="min-h-screen bg-[#f3f4f6] p-4 md:p-6 pt-24 md:pt-32">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-red-600">Teacher not found.</p>
          <Link
            to="/teachers"
            className="text-green-700 underline mt-4 inline-block"
          >
            ← Back to all teachers
          </Link>
        </div>
      </div>
    );
  }

  const teacher = normalizeTeacher(teacherData as any);
  const totalPrice = teacher.price * (durationMinutes / 60);

  // Handle booking with payment
  const handleBookLesson = async () => {
    if (!id) {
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
        tutorId: id,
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

  const handleSendMessage = async () => {
    if (!user) {
      toast.error("Please login to send messages");
      navigate("/login");
      return;
    }

    const tutorUserId = teacherData?.userId;
    if (!tutorUserId) {
      toast.error("Tutor user ID not found");
      return;
    }

    try {
      const response = await createConversation(tutorUserId).unwrap();
      if (response?.id) {
        dispatch(setActiveConversationId(response.id));
        if (user.role === "tutor") {
          navigate("/teacher/message");
        } else {
          navigate("/student/messages");
        }
      } else {
        toast.error("Failed to start conversation");
      }
    } catch (err: any) {
      console.error("Failed to create conversation:", err);
      toast.error(err?.data?.message || "Failed to start conversation");
    }
  };

  // Helper to format location
  const location =
    [teacher.city, teacher.country].filter(Boolean).join(", ") ||
    "Location not specified";

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-4 sm:p-6 pt-24 sm:pt-32 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <MotionWrapper direction="up" delay={0.1}>
          <Link
            to="/teachers"
            className="inline-flex items-center gap-2 text-[#4B5563] bg-white border border-gray-200 px-4 md:px-5 py-2 md:py-2.5 rounded-[12px] font-medium text-[14px] md:text-[15px] mb-6 md:mb-8 hover:bg-gray-50 transition shadow-sm"
          >
            <ArrowLeft size={18} />
            Back to all teachers
          </Link>
        </MotionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* LEFT COLUMN - Teacher Info */}
          <MotionWrapper
            direction="right"
            delay={0.2}
            className="bg-white rounded-[24px] p-5 sm:p-6 shadow-sm border border-gray-100 h-fit"
          >
            <div className="flex flex-col items-center">
              {teacher.image ? (
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-32 h-32 rounded-[16px] object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-[16px] bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-700 text-3xl font-bold">
                  {teacher.name.charAt(0).toUpperCase()}
                </div>
              )}
              <h2 className="text-xl sm:text-[26px] font-bold text-[#111111] mt-5 text-center leading-tight">
                {teacher.name}
                <BadgeCheck className="inline-block text-[#1D9BF0] fill-[#1D9BF0] w-5 h-5 sm:w-6 sm:h-6 ml-1.5 align-middle shrink-0" />
              </h2>
              <p className="text-[#4B5563] text-center text-[15px] mt-1.5 px-4 leading-snug">
                {teacher.subject} Specialist
              </p>

              <div className="flex items-center justify-center text-[#4B5563] text-[14px] mt-3 gap-1.5 flex-wrap px-2">
                <MapPin size={16} className="shrink-0" />
                <span className="text-center">{location}</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4 text-[14px] sm:text-[15px]">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${i < Math.floor(teacher.rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-gray-200 text-gray-200"}`}
                    />
                  ))}
                </div>
                <span className="text-[#F59E0B] font-semibold ml-0.5">
                  {teacher.rating}
                </span>
                <span className="text-[#4B5563]">
                  ({teacher.reviews} reviews)
                </span>
              </div>

              <div className="w-full space-y-4 mt-8">
                <div className="flex items-start gap-3">
                  <GraduationCap size={20} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <span className="text-[#4B5563] text-[15px] leading-snug">
                    {teacher.experience} of experience
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <BookOpen size={20} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <span className="text-[#4B5563] text-[15px] leading-snug">
                    {teacher.lessons}+ Lessons completed
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Languages size={20} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <span className="text-[#4B5563] text-[15px] leading-snug">
                    {teacher.language.join(", ") || "Not specified"}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <span className="text-[#4B5563] text-[15px] leading-snug">
                    {teacher.sessionDuration} min sessions
                  </span>
                </div>
              </div>

              {/* Booking Section */}
              <div className="mt-8 w-full">
                <div className="mb-4 space-y-4">
                  <div>
                    <label className="text-[#4B5563] text-[14px] font-medium block mb-2">
                      Select Session Duration
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {DURATION_OPTIONS.map((minutes) => (
                        <button
                          key={minutes}
                          onClick={() => setDurationMinutes(minutes)}
                          className={`py-2 rounded-lg border-2 transition-all cursor-pointer font-bold text-xs ${
                            durationMinutes === minutes
                              ? "border-[#0B2117] bg-[#0B2117] text-white"
                              : "border-gray-200 hover:border-gray-300 text-gray-700"
                          }`}
                        >
                          {minutes / 60}h
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lesson-date"
                      className="text-[#4B5563] text-[14px] font-medium flex items-center gap-2 mb-2"
                    >
                      <Calendar size={16} />
                      Select Date
                    </label>
                    <input
                      id="lesson-date"
                      type="date"
                      value={selectedDate}
                      min={toDateInputValue(new Date())}
                      onChange={(event) => setSelectedDate(event.target.value)}
                      className="w-full rounded-lg border-2 border-gray-200 px-3 py-2.5 text-[14px] text-gray-800 outline-none transition focus:border-[#0B2117] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lesson-time"
                      className="text-[#4B5563] text-[14px] font-medium flex items-center gap-2 mb-2"
                    >
                      <Clock size={16} />
                      Select Available Time
                    </label>
                    <select
                      id="lesson-time"
                      value={selectedSlotValue}
                      onChange={(event) => setSelectedSlotValue(event.target.value)}
                      disabled={
                        !selectedDate ||
                        isFetchingDateAvailability ||
                        bookingSlots.length === 0
                      }
                      className="w-full rounded-lg border-2 border-gray-200 px-3 py-2.5 text-[14px] text-gray-800 outline-none transition focus:border-[#0B2117] disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 cursor-pointer"
                    >
                      {isFetchingDateAvailability ? (
                        <option value="">Loading free times...</option>
                      ) : bookingSlots.length > 0 ? (
                        bookingSlots.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))
                      ) : (
                        <option value="">
                          No free time on this date
                        </option>
                      )}
                    </select>
                    <p className="mt-2 text-[12px] leading-relaxed text-[#6B7280]">
                      Times are loaded from the tutor's free slots for the selected date.
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#4B5563] text-[14px]">
                    Total Price
                  </span>
                  <h2 className="text-[28px] font-bold text-[#0B2117] leading-none">
                    €{totalPrice}
                  </h2>
                </div>

                <button
                  onClick={handleBookLesson}
                  disabled={isProcessing || isFetchingDateAvailability || !selectedSlot}
                  className={`w-full text-white py-3.5 rounded-[12px] font-medium text-[15.5px] transition ${
                    isProcessing || isFetchingDateAvailability || !selectedSlot
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#0B2117] hover:bg-[#0A1A12] cursor-pointer"
                  }`}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    "Book Lesson Confirm"
                  )}
                </button>

                <button
                  onClick={handleSendMessage}
                  disabled={isCreatingConv}
                  className="w-full border border-gray-300 py-3.5 rounded-[12px] mt-3 font-medium text-[15.5px] text-[#111111] hover:bg-gray-50 transition cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isCreatingConv ? "Starting chat..." : "Send Message"}
                </button>
              </div>
            </div>
          </MotionWrapper>

          {/* RIGHT COLUMN - Details */}
          <div className="order-1 lg:order-2 lg:col-span-2 space-y-6">
            {/* Video Section */}
            <MotionWrapper
              direction="left"
              delay={0.3}
              className="relative rounded-3xl overflow-hidden h-[250px] md:h-[350px]"
            >
              {teacher.videoUrl ? (
                <iframe
                  src={teacher.videoUrl.replace("watch?v=", "embed/")}
                  className="w-full h-full"
                  title={`${teacher.name} introduction video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img
                  src={
                    teacher.image ||
                    "https://images.unsplash.com/photo-1544717305-2782549b5136"
                  }
                  alt="Teaching"
                  className="w-full h-full object-cover"
                />
              )}
              {!teacher.videoUrl && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center">
                    <Play className="fill-green-600 text-green-600 ml-1" />
                  </div>
                </div>
              )}
            </MotionWrapper>

            {/* About / Reviews Tabs */}
            <MotionWrapper
              direction="up"
              delay={0.4}
              className="bg-white rounded-3xl p-5 md:p-8 shadow-sm"
            >
              <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap scrollbar-hide">
                <button
                  className={`flex-1 font-medium py-4 px-4 transition cursor-pointer ${activeTab === "about" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("about")}
                >
                  About
                </button>
                <button
                  className={`flex-1 font-medium py-4 px-4 transition cursor-pointer ${activeTab === "reviews" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("reviews")}
                >
                  Reviews ({teacher.reviews})
                </button>
                <button
                  className={`flex-1 font-medium py-4 px-4 transition cursor-pointer ${activeTab === "availability" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("availability")}
                >
                  Availability
                </button>
              </div>

              <div className="mt-8">
                <MotionWrapper key={activeTab} direction="up" delay={0.1}>
                  {activeTab === "about" && (
                    <div className="pt-2 space-y-8">
                      {/* Bio */}
                      <div>
                        <h2 className="text-[22px] font-semibold text-[#111111] mb-3">
                          About Me
                        </h2>
                        {teacher.description.trim().startsWith("<") ? (
                          <div
                            className="text-[#6B7280] text-[15.5px] leading-[1.8] mt-4"
                            dangerouslySetInnerHTML={{ __html: teacher.description }}
                          />
                        ) : (
                          <p className="text-[#6B7280] text-[15.5px] leading-[1.8] mt-4">
                            {teacher.description}
                          </p>
                        )}
                      </div>

                      {/* Location & Contact Info */}
                      <div className="flex flex-wrap gap-x-6 gap-y-3">
                        {teacher.city && teacher.country && (
                          <div className="flex items-center gap-2 text-[#6B7280]">
                            <MapPin size={18} />
                            <span>
                              Based in {teacher.city}, {teacher.country}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-2 text-[#6B7280]">
                          <Mail size={18} />
                          <span>{teacher.email}</span>
                        </div>
                      </div>

                      {/* Skills data inside About */}
                      <div className="border-t border-gray-100 pt-6">
                        <h2 className="text-[22px] font-bold text-[#111111] mb-5">
                          Teaching Skill
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                          {teacher.teachingSkills.length > 0 ? (
                            teacher.teachingSkills.map((skill, index) => (
                              <div
                                key={index}
                                className="bg-[#EAF1EC] rounded-xl px-5 py-3.5 flex items-center gap-3 text-[#111111] text-[15px] font-medium"
                              >
                                <BadgeCheck
                                  size={18}
                                  className="text-orange-500 stroke-[1.8] flex-shrink-0"
                                />
                                {skill}
                              </div>
                            ))
                          ) : (
                            <p className="text-[#6B7280]">
                              No specific skills listed.
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Education data inside About */}
                      <div className="border-t border-gray-100 pt-6">
                        <h2 className="text-[22px] font-bold text-[#111111] mb-5">
                          Credentials & Experience
                        </h2>
                        <div className="space-y-3.5">
                          {teacherData.education && teacherData.education.length > 0 ? (
                            teacherData.education.map((edu: any, index: number) => (
                              <div
                                key={edu.id || index}
                                className="bg-[#EAEDF1] rounded-xl px-5 py-4 flex items-center gap-3.5 text-[#111111]"
                              >
                                <GraduationCap className="text-[#0B2117] stroke-[1.8] w-5 h-5 flex-shrink-0" />
                                <span className="text-[15px] font-medium text-[#111111]">
                                  {edu.degree}, {edu.institution}
                                </span>
                              </div>
                            ))
                          ) : (
                            <p className="text-[#6B7280]">
                              No education qualifications listed.
                            </p>
                          )}
                        </div>
                      </div>

                    </div>
                  )}

                  {activeTab === "reviews" && (
                    <div className="pt-2">
                      {(() => {
                        const tutorDetails = teacherData as any;
                        const reviewsList = tutorDetails?.reviews || [];

                        return (
                          <>
                            {/* Rating Breakdown Header Card */}
                            <div className="bg-[#F0F7F4] rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8 border border-[#E6EFEA]">
                              <div className="flex flex-col items-center justify-center text-center shrink-0">
                                <span className="text-[72px] font-black text-[#0B2117] leading-none mb-2">
                                  {teacher.rating}
                                </span>
                                <div className="flex items-center gap-1 mb-2">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      size={18}
                                      className={
                                        i < Math.floor(teacher.rating)
                                          ? "fill-[#F59E0B] text-[#F59E0B]"
                                          : "fill-gray-200 text-gray-200"
                                      }
                                    />
                                  ))}
                                </div>
                                <span className="text-[#6B7280] text-xs font-semibold">
                                  {tutorDetails?.totalReviews || teacher.reviews} reviews
                                </span>
                              </div>

                              {/* Progress Bar Breakdown */}
                              <div className="flex-1 w-full max-w-md space-y-2">
                                {[5, 4, 3, 2, 1].map((starVal) => {
                                  const breakdown = tutorDetails?.ratingBreakdown?.find(
                                    (item: any) => item.star === starVal,
                                  );
                                  const count = breakdown?.count || 0;
                                  const percentage = breakdown?.percentage || 0;

                                  return (
                                    <div
                                      key={starVal}
                                      className="flex items-center gap-3 text-xs font-semibold text-gray-600"
                                    >
                                      <span className="w-3 text-right">{starVal}</span>
                                      <Star size={12} className="fill-[#F59E0B] text-[#F59E0B] shrink-0" />
                                      <div className="flex-1 h-2 bg-gray-200/60 rounded-full overflow-hidden">
                                        <div
                                          className="h-full bg-[#E68A45] rounded-full transition-all duration-300"
                                          style={{ width: `${percentage}%` }}
                                        />
                                      </div>
                                      <span className="w-10 text-right text-gray-400 font-bold">
                                        {count}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Reviews Listing */}
                            {reviewsList.length === 0 ? (
                              <div className="mt-10 text-center py-8">
                                <p className="text-gray-400 font-semibold">
                                  No reviews yet.
                                </p>
                              </div>
                            ) : (
                              <>
                                <div className="mt-8 space-y-6">
                                  {reviewsList.slice(0, visibleReviews).map((rev: any) => {
                                    const formattedDate = rev.reviewDate
                                      ? new Date(rev.reviewDate).toLocaleDateString("en-US", {
                                          month: "short",
                                          day: "numeric",
                                          year: "numeric",
                                        })
                                      : "Recent";

                                    return (
                                      <div
                                        key={rev.id}
                                        className="border-b border-gray-100 pb-6 last:border-0 flex gap-4 items-start"
                                      >
                                        {rev.studentAvatar ? (
                                          <img
                                            src={rev.studentAvatar}
                                            alt={rev.studentName}
                                            className="w-12 h-12 rounded-[8px] object-cover shrink-0 border border-gray-100 shadow-xs"
                                          />
                                        ) : (
                                          <div className="w-12 h-12 rounded-[8px] bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-700 text-lg font-bold shrink-0 shadow-xs">
                                            {rev.studentName?.charAt(0).toUpperCase() || "S"}
                                          </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                          <div className="flex justify-between items-start">
                                            <div>
                                              <h4 className="font-bold text-gray-800 text-sm">
                                                {rev.studentName || "Student"}
                                              </h4>
                                              <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
                                                {rev.totalLessonsCompleted || 0} lessons completed
                                              </p>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                              <div className="flex items-center gap-0.5">
                                                {[...Array(5)].map((_, idx) => (
                                                  <Star
                                                    key={idx}
                                                    size={12}
                                                    className={
                                                      idx < (rev.rating || 5)
                                                        ? "fill-[#F59E0B] text-[#F59E0B]"
                                                        : "fill-gray-200 text-gray-200"
                                                    }
                                                  />
                                                ))}
                                              </div>
                                              <span className="text-[10px] text-gray-400 font-semibold">
                                                {formattedDate}
                                              </span>
                                            </div>
                                          </div>
                                          <p className="text-gray-600 text-xs mt-2.5 leading-relaxed font-semibold">
                                            {rev.comment}
                                          </p>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>

                                {reviewsList.length > visibleReviews && (
                                  <button
                                    onClick={() => setVisibleReviews((prev) => prev + 5)}
                                    className="w-full mt-6 border border-gray-300 rounded-xl py-3 text-center text-sm font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                                  >
                                    Load more
                                  </button>
                                )}
                              </>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  )}

                  {activeTab === "availability" && (
                    <div className="pt-2 space-y-6">
                      {/* Next Available Banner */}
                      {teacherData.availability && teacherData.availability.length > 0 ? (
                        (() => {
                          const firstSlot = teacherData.availability[0];
                          const dayFormatted = firstSlot.dayOfWeek.charAt(0) + firstSlot.dayOfWeek.slice(1).toLowerCase();
                          return (
                            <div className="bg-[#F4FBF7] rounded-xl p-5 space-y-2 border border-[#E6EFEA]">
                              <div className="flex items-center gap-2 text-[#0A5C36] font-semibold text-[15px]">
                                <Clock className="w-5 h-5 stroke-[2]" />
                                Next Available
                              </div>
                              <div className="text-[#EA580C] text-[22px] font-bold">
                                {dayFormatted} at {firstSlot.startTime}
                              </div>
                            </div>
                          );
                        })()
                      ) : (
                        <div className="bg-[#F4FBF7] rounded-xl p-5 space-y-2 border border-[#E6EFEA]">
                          <div className="flex items-center gap-2 text-[#0A5C36] font-semibold text-[15px]">
                            <Clock className="w-5 h-5 stroke-[2]" />
                            Next Available
                          </div>
                          <div className="text-[#EA580C] text-[22px] font-bold">
                            Not Available / Contact Tutor
                          </div>
                        </div>
                      )}

                      {/* Typical Availability */}
                      <div>
                        <h3 className="text-[17px] font-bold text-[#374151] tracking-wide mb-4 uppercase">
                          Typical Availability
                        </h3>
                        <div className="space-y-3">
                          {/* Timezone Card */}
                          {teacherData.availability && teacherData.availability.length > 0 && (
                            <div className="bg-[#EAEDF1] rounded-xl px-5 py-4 space-y-1">
                              <span className="block text-[14px] font-semibold text-[#6D7379]">
                                Timezone
                              </span>
                              <span className="block text-[16px] font-bold text-[#111111]">
                                {teacherData.availability[0].timezone}
                              </span>
                            </div>
                          )}

                          {/* Day Slots Cards */}
                          {teacherData.availability && teacherData.availability.length > 0 ? (
                            teacherData.availability.map((slot: any, index: number) => {
                              const dayFormatted = slot.dayOfWeek.charAt(0) + slot.dayOfWeek.slice(1).toLowerCase();
                              return (
                                <div
                                  key={slot.id || index}
                                  className="bg-[#EAEDF1] rounded-xl px-5 py-4 space-y-1"
                                >
                                  <span className="block text-[14px] font-semibold text-[#6D7379]">
                                    {dayFormatted}
                                  </span>
                                  <span className="block text-[16px] font-bold text-[#111111]">
                                    {slot.startTime} - {slot.endTime}
                                  </span>
                                </div>
                              );
                            })
                          ) : (
                            <p className="text-[#6B7280]">
                              No weekly availability hours specified.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </MotionWrapper>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </div>
  );
}
