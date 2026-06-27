// src/pages/TeacherDetailsPage.tsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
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
} from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import {
  useGetTutorByIdQuery,
  useCreateCheckoutSessionMutation,
} from "@/redux/features/home/teacher/tutorsApi";
import { normalizeTeacher } from "@/redux/features/home/teacher/teacherHelpers";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import { useCreateConversationMutation } from "@/redux/features/chat/chatApi";
import { setActiveConversationId } from "@/redux/features/chat/chatSlice";

export default function TeacherDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [activeTab, setActiveTab] = useState("about");
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const { data: teacherData, isLoading, isError } = useGetTutorByIdQuery(id!);
  const [createCheckoutSession] = useCreateCheckoutSessionMutation();
  const [createConversation, { isLoading: isCreatingConv }] = useCreateConversationMutation();

  const isSlotBooked = (slot: any) => {
    if (!slot || !teacherData?.privateBookingAvailability?.bookedSlots) return false;
    return teacherData.privateBookingAvailability.bookedSlots.some((booked: any) => {
      if (booked.availabilityId && booked.availabilityId === slot.id) return true;
      if (booked.startsAt && booked.startsAt === slot.startsAt) return true;
      if (booked.date === slot.date && booked.startTime === slot.startTime) return true;
      return false;
    });
  };

  const convertTo24Hour = (timeStr: string): string => {
    if (!timeStr) return "";
    const match = timeStr.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if (!match) return timeStr;
    
    let [_, hoursStr, minutesStr, , ampm] = match;
    let hours = parseInt(hoursStr, 10);
    const minutes = minutesStr;
    
    if (ampm) {
      const period = ampm.toUpperCase();
      if (period === "PM" && hours < 12) {
        hours += 12;
      } else if (period === "AM" && hours === 12) {
        hours = 0;
      }
    }
    
    const formattedHours = String(hours).padStart(2, "0");
    return `${formattedHours}:${minutes}`;
  };

  const isSlotInPast = (slot: any) => {
    if (!slot) return false;
    if (slot.startsAt) {
      return new Date(slot.startsAt) < new Date();
    }
    if (slot.date && slot.startTime) {
      const time24 = convertTo24Hour(slot.startTime);
      const dateTimeStr = `${slot.date}T${time24}`;
      const slotDateTime = new Date(dateTimeStr);
      return !isNaN(slotDateTime.getTime()) && slotDateTime < new Date();
    }
    return false;
  };

  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  // Prepopulate date and time from teacher's availability
  useEffect(() => {
    if (teacherData?.availability && teacherData.availability.length > 0) {
      const firstFreeSlot = teacherData.availability.find(
        (slot: any) => !isSlotBooked(slot) && !isSlotInPast(slot)
      );
      if (firstFreeSlot) {
        setSelectedDate(firstFreeSlot.date || "");
        setSelectedTime(firstFreeSlot.startTime || "");
      } else {
        const firstSlot = teacherData.availability[0];
        setSelectedDate(firstSlot.date || "");
        setSelectedTime(firstSlot.startTime || "");
      }
    }
  }, [teacherData]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f3f4f6] p-6 pt-32">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-[24px] p-6 h-[600px]"></div>
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-3xl h-[350px]"></div>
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
      <div className="min-h-screen bg-[#f3f4f6] p-6 pt-32">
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
  const totalPrice = teacher.price * selectedDuration;

  // Filter slots by selected date and ensure they are not booked and not in the past
  const slotsForSelectedDate = teacherData?.availability?.filter(
    (slot: any) => slot.date === selectedDate && !isSlotBooked(slot) && !isSlotInPast(slot)
  ) || [];

  const handleDateChange = (dateVal: string) => {
    setSelectedDate(dateVal);
    const slots = teacherData?.availability?.filter(
      (slot: any) => slot.date === dateVal && !isSlotBooked(slot) && !isSlotInPast(slot)
    ) || [];
    if (slots.length > 0) {
      setSelectedTime(slots[0].startTime || "");
    } else {
      setSelectedTime("");
    }
  };

  // Handle booking with payment
  const handleBookLesson = async () => {
    if (!id) {
      toast.error("Teacher ID not found");
      return;
    }

    if (!selectedDate || !selectedTime) {
      toast.error("Please select a date and time slot");
      return;
    }

    const selectedSlot = teacherData?.availability?.find(
      (slot: any) => slot.date === selectedDate && slot.startTime === selectedTime
    );

    if (!selectedSlot) {
      toast.error("The selected slot is invalid or unavailable");
      return;
    }

    if (isPastSlot) {
      toast.error("Private lesson time must be in the future");
      return;
    }

    setIsProcessing(true);
    try {
      const response = await createCheckoutSession({
        tutorId: id,
        sessionCount: selectedDuration,
        scheduledDate: selectedSlot.date || selectedDate,
        scheduledTime: selectedSlot.startTime || selectedTime,
        availabilityId: selectedSlot.id,
        startsAt: selectedSlot.startsAt,
        endsAt: selectedSlot.endsAt,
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

  const selectedSlot = teacherData?.availability?.find(
    (slot: any) => slot.date === selectedDate && slot.startTime === selectedTime
  );

  const isPastSlot = isSlotInPast(selectedSlot);

  const isBookingDisabled =
    isProcessing ||
    !selectedDate ||
    !selectedTime ||
    !selectedSlot ||
    isSlotBooked(selectedSlot) ||
    isPastSlot;

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6 pt-32">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <MotionWrapper direction="up" delay={0.1}>
          <Link
            to="/teachers"
            className="inline-flex items-center gap-2 text-[#4B5563] bg-white border border-gray-200 px-5 py-2.5 rounded-[12px] font-medium text-[15px] mb-8 hover:bg-gray-50 transition shadow-sm"
          >
            <ArrowLeft size={18} />
            Back to all teachers
          </Link>
        </MotionWrapper>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN - Teacher Info */}
          <MotionWrapper
            direction="right"
            delay={0.2}
            className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 h-fit"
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
              <h2 className="text-[26px] font-bold text-[#111111] mt-5 flex items-center gap-2">
                {teacher.name}
                <BadgeCheck className="text-blue-500 fill-blue-500 w-6 h-6" />
              </h2>
              <p className="text-[#4B5563] text-center text-[15px] mt-1.5 px-4 leading-snug">
                {teacher.subject} Specialist
              </p>

              <div className="flex items-center text-[#4B5563] text-[14px] mt-3 gap-1.5">
                <MapPin size={16} />
                <span>{location}</span>
              </div>

              <div className="flex items-center gap-1.5 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={`${i < Math.floor(teacher.rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-gray-200 text-gray-200"}`}
                  />
                ))}
                <span className="text-[#F59E0B] font-medium text-[16px] ml-1">
                  {teacher.rating}
                </span>
                <span className="text-[#4B5563] ml-1 text-[15px]">
                  ({teacher.reviews} reviews)
                </span>
              </div>

              <div className="w-full space-y-4 mt-8">
                <div className="flex items-center gap-3">
                  <GraduationCap size={20} className="text-[#F59E0B]" />
                  <span className="text-[#4B5563] text-[15px]">
                    {teacher.experience} of experience
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <BookOpen size={20} className="text-[#F59E0B]" />
                  <span className="text-[#4B5563] text-[15px]">
                    {teacher.lessons}+ Lessons completed
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Languages size={20} className="text-[#F59E0B]" />
                  <span className="text-[#4B5563] text-[15px]">
                    {teacher.language.join(", ") || "Not specified"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={20} className="text-[#F59E0B]" />
                  <span className="text-[#4B5563] text-[15px]">
                    {teacher.sessionDuration} min sessions
                  </span>
                </div>
              </div>

              {/* Booking Section */}
              <div className="mt-8 w-full">
                {/* Session Duration Selector */}
                <div className="mb-4">
                  <label className="text-[#4B5563] text-[14px] font-medium block mb-2">
                    Select Session Duration
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((hours) => (
                      <button
                        key={hours}
                        onClick={() => setSelectedDuration(hours)}
                        className={`flex-1 py-2 rounded-lg border-2 transition-all cursor-pointer ${
                          selectedDuration === hours
                            ? "border-[#0B2117] bg-[#0B2117] text-white"
                            : "border-gray-200 hover:border-gray-300 text-gray-700"
                        }`}
                      >
                        {hours}h
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Date */}
                <div className="mb-4">
                  <label className="text-[#4B5563] text-[14px] font-medium block mb-2">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    min={getTodayString()}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#101828] focus:outline-none focus:border-[#0B2117] transition-colors font-sans cursor-pointer"
                  />
                </div>

                {/* Select Available Time */}
                <div className="mb-4">
                  <label className="text-[#4B5563] text-[14px] font-medium block mb-2">
                    Select Available Time
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#101828] focus:outline-none focus:border-[#0B2117] transition-colors font-sans cursor-pointer"
                  >
                    {slotsForSelectedDate.length > 0 ? (
                      slotsForSelectedDate.map((slot: any) => (
                        <option key={slot.id} value={slot.startTime}>
                          {slot.startTime}
                        </option>
                      ))
                    ) : (
                      <option value="">No times available</option>
                    )}
                  </select>
                  <p className="text-[12px] text-gray-400 mt-1.5 font-sans leading-normal">
                    Times are loaded from the tutor's free slots for the selected date.
                  </p>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#4B5563] text-[14px]">
                    Total Price
                  </span>
                  <h2 className="text-[28px] font-bold text-[#0B2117] leading-none">
                    ${totalPrice}
                  </h2>
                </div>

                <button
                  onClick={handleBookLesson}
                  disabled={isBookingDisabled}
                  className={`w-full text-white py-3.5 rounded-[12px] font-medium text-[15.5px] transition ${
                    isBookingDisabled
                      ? "bg-gray-400 cursor-not-allowed opacity-50"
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
                  ) : !selectedDate || !selectedTime ? (
                    "Select Date & Time"
                  ) : !selectedSlot ? (
                    "Outside Tutor Availability"
                  ) : isSlotBooked(selectedSlot) ? (
                    "Tutor Already Booked"
                  ) : isPastSlot ? (
                    "Lesson Time is in the Past"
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
          <div className="lg:col-span-2 space-y-6">
            {/* Video Section */}
            <MotionWrapper
              direction="left"
              delay={0.3}
              className="relative rounded-3xl overflow-hidden h-[350px]"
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
              className="bg-white rounded-3xl p-8 shadow-sm"
            >
              <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap">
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
                      <div className="bg-[#EAF1EC] rounded-[16px] px-10 py-8 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-10">
                        <div className="flex flex-col items-center">
                          <span className="text-[72px] font-bold text-[#111A24] leading-none mb-2">
                            {teacher.rating}
                          </span>
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={22}
                                className={`${i < Math.floor(teacher.rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-gray-300 text-gray-300"}`}
                              />
                            ))}
                          </div>
                          <span className="text-[#4B5563] text-[15.5px]">
                            {teacher.reviews} reviews
                          </span>
                        </div>
                      </div>

                      <div className="mt-10 text-center py-8">
                        <p className="text-[#6B7280]">
                          Reviews will appear here once students leave feedback.
                        </p>
                      </div>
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


