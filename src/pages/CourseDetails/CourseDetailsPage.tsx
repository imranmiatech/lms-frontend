// src/pages/CourseDetailsPage.tsx
import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Users,
  Clock,
  Globe,
  Star,
  Check,
  Calendar,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { AlertCircle } from "lucide-react";

import {
  useGetCourseByIdQuery,
  useCreateCheckoutCourseSessionMutation,
} from "@/redux/features/home/course/courseApi";
import { transformToUICourse } from "@/redux/features/home/course/courseUtils";
import EnrollModal from "@/pages/CourseDetails/EnrollModal";
import TeacherProfileDetails from "@/pages/CourseDetails/TeacherProfileDetails";

export default function CourseDetailsPage(): React.JSX.Element {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"overview" | "curriculum">(
    "overview",
  );
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showTeacherProfileId, setShowTeacherProfileId] = useState<string | null>(null);

  // Fetch course data
  const {
    data: courseData,
    isLoading,
    isError,
    error,
  } = useGetCourseByIdQuery(courseId || "", {
    skip: !courseId,
  });

  // Create checkout session mutation
  const [createCheckoutSession, { isLoading: isCreatingSession }] =
    useCreateCheckoutCourseSessionMutation();

  // Transform API data to UI format
  const course = courseData?.data ? transformToUICourse(courseData.data) : null;

  // Loading state
  if (isLoading) {
    return (
      <div className="pt-32 pb-12 px-4 sm:px-0 max-w-7xl mx-auto">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0f4d3a]"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError || !course) {
    return (
      <div className="pt-32 pb-12 px-4 sm:px-0 max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="p-4 bg-red-50 text-red-500 rounded-2xl mb-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-neutral-800">
            Failed to Load Course
          </h3>
          <p className="text-sm text-neutral-400 font-medium mt-1 mb-6">
            {error && "message" in error
              ? error.message
              : "Course not found or unavailable"}
          </p>
          <button
            onClick={() => navigate("/classes-courses")}
            className="px-5 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl tracking-wider uppercase hover:bg-neutral-800 shadow-md cursor-pointer transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const enrolledCount = course.enrolled || 0;
  const fillPercentage = (enrolledCount / course.capacity) * 100;

  // Use real data from API
  const featuresList =
    course.features && course.features.length > 0
      ? course.features
      : course.extraInfos || [
          "Live interactive classes",
          "Certificate upon completion",
          "Lifetime access to course materials",
          "Project-based learning",
        ];

  const handleContinuePayment = async () => {
    if (!courseId) return;

    try {
      const result = await createCheckoutSession({ courseId }).unwrap();
      if (result.success && result.data?.url) {
        window.location.href = result.data.url;
      } else {
        alert(result.message || "Failed to create checkout session");
      }
    } catch (err: any) {
      alert(err?.data?.message || "Failed to create checkout session");
    }
  };

  return (
    <div className="w-full space-y-6 mx-auto px-4 sm:px-6 lg:px-8 py-4 max-w-7xl">
      {/* Back button */}
      <div className="flex items-center mt-[94px]">
        <Link to="/courses">
          <button
            id="back-to-course-link"
            onClick={() => navigate("/classes-courses")}
            className="inline-flex items-center gap-2 text-[#4B5563] bg-white border border-gray-200 px-5 py-2.5 rounded-[12px] cursor-pointer font-medium text-[15px] mb-8 hover:bg-gray-50 transition shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to courses</span>
          </button>
        </Link>
      </div>

      {/* Hero Header Card */}
      <div className="w-full rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Cover/Thumbnail Image */}
          <div className="w-20 h-20 sm:w-[100px] sm:h-[100px] rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-neutral-150 relative">
            <img
              src={course.imageUrl || "https://via.placeholder.com/100x100"}
              alt={course.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://via.placeholder.com/100x100";
              }}
            />
          </div>

          {/* Core Info */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-[#1E242C] text-[32px] font-medium leading-[140%]">
                {course.title}
              </h1>
              <span className="rounded-full border-[0.4px] border-[#D95DA3] bg-[#FBF1F7] text-[#D95DA3] text-xs font-normal leading-normal px-3 py-1.5 w-max">
                {course.category}
              </span>
            </div>

            <p className="max-w-5xl text-[#475569] text-base font-normal leading-[140%]">
              {course.description}
            </p>

            {/* Micro stats */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-1 text-xs font-semibold text-neutral-500">
              <div className="flex items-center gap-1.5 text-[#2F343A] text-sm font-normal">
                <Users className="w-4 h-4" />
                <span>{enrolledCount} Enrolled</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#2F343A] text-sm font-normal">
                <Clock className="w-4 h-4" />
                <span>
                  {course.durationWeeks} Week
                  {course.durationWeeks !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#2F343A] text-sm font-normal">
                <Globe className="w-4 h-4" />
                <span>{course.language}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#2F343A] text-sm font-normal">
                <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                <span>{course.rating} Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Controls */}
      <div className="flex items-center px-1 pt-2">
        <div className="flex gap-4">
          <button
            id="tab-overview"
            onClick={() => setActiveTab("overview")}
            className={`w-[292px] rounded-lg px-5 py-2 cursor-pointer transition-all relative text-center text-[18px] font-medium leading-[140%] tracking-[0.27px] text-[#0E3128] ${
              activeTab === "overview"
                ? "border-b-2 border-[#0E3128] bg-[#EAEAEA]"
                : "text-center text-[18px] font-normal leading-[140%] tracking-[0.09px] text-[#2F343A] hover:text-neutral-600"
            }`}
          >
            Overview
            {activeTab === "overview" && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-neutral-900 rounded-t" />
            )}
          </button>

          <button
            id="tab-curriculum"
            onClick={() => setActiveTab("curriculum")}
            className={`w-[292px] rounded-lg px-5 py-2 cursor-pointer transition-all relative text-center text-[18px] font-medium leading-[140%] tracking-[0.27px] text-[#0E3128] ${
              activeTab === "curriculum"
                ? "border-b-2 border-[#0E3128] bg-[#EAEAEA]"
                : "text-center text-[18px] font-normal leading-[140%] tracking-[0.09px] text-[#2F343A] hover:text-neutral-600"
            }`}
          >
            Curriculum
            {activeTab === "curriculum" && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-neutral-900 rounded-t" />
            )}
          </button>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Content */}
        <div className="lg:col-span-8 space-y-6">
          {activeTab === "overview" ? (
            <>
              {/* What you'll get */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 space-y-4">
                <h3 className="text-[17px] font-bold text-neutral-900">
                  What you'll get
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {featuresList.slice(0, 6).map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-[18px] h-[18px] rounded-full border border-[#FF7A00] flex items-center justify-center text-[#FF7A00] bg-[#FFF8F2] flex-shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="text-sm font-semibold text-neutral-700">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Topics covered */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 space-y-4">
                <h3 className="text-[17px] font-bold text-neutral-900">
                  Topics covered
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {course.topics?.map((topic) => (
                    <span
                      key={topic}
                      className="px-4 py-2 bg-[#F3F4F6] hover:bg-[#E5E7EB] transition text-xs font-bold text-neutral-500 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 space-y-4">
                <h3 className="text-[17px] font-bold text-neutral-900">
                  Requirements
                </h3>
                <div className="text-sm font-semibold text-neutral-700">
                  {course.requirement}
                </div>
              </div>

              {/* Instructor Profile */}
              <div className="bg-white rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-[#FFE5ED] border border-neutral-100 relative shadow-sm">
                    <img
                      src={
                        course.imageUrl || "https://via.placeholder.com/100x100"
                      }
                      alt={course.instructor}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/100x100";
                      }}
                    />
                  </div>
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-lg sm:text-xl font-bold text-neutral-900">
                        {course.instructor}
                      </h4>
                      <span className="w-[18px] h-[18px] bg-[#2F80ED] text-white rounded-full flex items-center justify-center">
                        <svg
                          className="w-3 h-3 text-white fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          />
                        </svg>
                      </span>
                    </div>

                    <span className="inline-block text-[11px] font-bold text-[#E59A18] bg-[#FFF9ED] px-2.5 py-0.5 rounded border border-[#FFEDB3]/35">
                      {course.category}
                    </span>

                    <p className="text-xs sm:text-xs text-neutral-500 font-semibold leading-relaxed mt-1">
                      Experienced instructor with expertise in {course.category}
                    </p>

                    <div>
                      <button
                        onClick={() => setShowTeacherProfileId(course.tutorId || course.tutor?.id || null)}
                        className="inline-flex items-center text-xs font-bold text-[#FF7A00] hover:text-orange-600 transition tracking-wide cursor-pointer bg-transparent border-none p-0"
                      >
                        View TeacherProfile <span className="ml-1 text-sm">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-[20px] p-6 sm:p-7 space-y-5">
              <div className="space-y-1">
                <h3 className="text-[#121417] text-2xl font-medium leading-[124%]">
                  Course Curriculum
                </h3>
                <p className="uppercase text-[#2F343A] font-inter text-sm font-normal leading-5 tracking-[0.224px]">
                  {course.courseDuration} weeks •{" "}
                  {course.curriculums?.length || 0} modules
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {course.curriculums?.map((curriculum, index) => (
                  <div
                    key={index}
                    className="w-full hover:bg-[#f1f3f5] transition-colors duration-150 p-4 sm:p-[18px] rounded-[10px] border border-[#E9ECEF] bg-[#f8f9fa]"
                  >
                    <h4 className="text-[#121417] font-inter text-base font-normal leading-[140%]">
                      {curriculum}
                    </h4>
                    <p className="mt-1 text-[#6C7787] text-xs font-normal leading-4 tracking-[0.18px]">
                      Module {index + 1}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Register Box */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-0 rounded-2xl border border-[#E9ECEF] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
          <div className="p-6 space-y-5">
            <div>
              <h2 className="text-[#121417] text-2xl font-medium leading-[124%]">
                {course.title}
              </h2>
              <p className="mt-1 text-[#2F343A] text-base font-normal leading-[140%]">
                with{" "}
                <span className="text-[#EC8936] text-base font-normal leading-[140%]">
                  {course.instructor.split(" ")[0]}
                </span>
              </p>
            </div>

            {/* Price */}
            <div className="space-y-0.5">
              <span className="text-right text-2xl font-bold leading-[124%]">
                €{course.price}
              </span>
              <p className="tracking-wide lowercase text-[#2F343A] text-left text-xs font-normal leading-normal">
                one-time • full course access
              </p>
            </div>

            {/* Enrollment progress */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[11px] font-extrabold text-[#525252]">
                <span className="flex items-center gap-2 text-[#2F343A] font-inter text-xs font-normal">
                  <Users className="w-4 h-4" />
                  Enrolled
                </span>
                <span className="text-[#2F343A] text-sm font-medium leading-5">
                  {enrolledCount}/{course.capacity} students
                </span>
              </div>
              <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#0f4d3a] h-full rounded-full transition-all duration-300"
                  style={{ width: `${fillPercentage}%` }}
                />
              </div>
            </div>

            {/* Course details */}
            <div className="space-y-2.5 pt-3 text-xs sm:text-[12.5px]">
              <div className="flex justify-between items-center font-semibold">
                <span className="flex items-center gap-2 text-[#2F343A] font-inter text-xs font-normal">
                  <Calendar className="w-4 h-4" /> Starts
                </span>
                <span className="text-[#2F343A] text-sm font-medium leading-5">
                  {course.starts}
                </span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="flex items-center gap-2 text-[#2F343A] font-inter text-xs font-normal">
                  <Clock className="w-4 h-4" /> Duration
                </span>
                <span className="text-[#2F343A] text-sm font-medium leading-5">
                  {course.duration}
                </span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="flex items-center gap-2 text-[#2F343A] font-inter text-xs font-normal">
                  <Calendar className="w-4 h-4" /> Schedule
                </span>
                <span className="text-[#2F343A] text-sm font-medium leading-5 text-right max-w-[200px]">
                  {course.schedule || `${course.time} ${course.timeZone}`}
                </span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="flex items-center gap-2 text-[#2F343A] font-inter text-xs font-normal">
                  <Globe className="w-4 h-4" /> Language
                </span>
                <span className="text-[#2F343A] text-sm font-medium leading-5">
                  {course.language}
                </span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="flex items-center gap-2 text-[#2F343A] font-inter text-xs font-normal">
                  <Clock className="w-4 h-4" /> Class Duration
                </span>
                <span className="text-[#2F343A] text-sm font-medium leading-5">
                  {course.durationMin} per session
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2 space-y-2.5">
              <button
                id="sidebar-pay-btn"
                onClick={() => setShowEnrollModal(true)}
                className="w-full py-3.5 px-4 transition shadow-lg flex items-center justify-center gap-2 cursor-pointer bg-[#0E3128] text-[#FEFEFE] text-center text-base font-medium leading-[150%] tracking-[0.08px] rounded-xl"
              >
                <span>Continue payment</span>
                <span className="font-semibold">→</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                <Shield className="w-3.5 h-3.5 text-neutral-400" />
                <span>Secure payment</span>
              </div>
            </div>
          </div>

          {/* Features checklist */}
          <div className="border-t border-neutral-100 bg-neutral-50/55 px-6 py-5 space-y-3">
            {featuresList.slice(0, 5).map((perk, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 text-[12.5px] font-semibold"
              >
                <div className="w-4 h-4 rounded-full border border-[#FF7A00] flex items-center justify-center text-[#FF7A00] bg-[#FFF8F2] flex-shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                </div>
                <span className="text-neutral-600">{perk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enroll Modal */}
      {showEnrollModal && (
        <EnrollModal
          course={course}
          onClose={() => setShowEnrollModal(false)}
          onConfirm={handleContinuePayment}
          isEnrolling={isCreatingSession}
        />
      )}

      {/* Teacher Profile Details Modal */}
      {showTeacherProfileId && (
        <TeacherProfileDetails
          userId={showTeacherProfileId}
          onClose={() => setShowTeacherProfileId(null)}
        />
      )}
    </div>
  );
}
