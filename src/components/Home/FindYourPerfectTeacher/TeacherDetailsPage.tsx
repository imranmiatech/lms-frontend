// src/pages/TeacherDetailsPage.tsx
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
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
  Award,
} from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import {
  useGetTutorByIdQuery,
  useCreateCheckoutSessionMutation,
} from "@/redux/features/home/teacher/tutorsApi";
import { normalizeTeacher } from "@/redux/features/home/teacher/teacherHelpers";
import { toast } from "sonner";

export default function TeacherDetailsPage() {
  const { id } = useParams<{ id: string }>();
  // Removed unused useNavigate
  const [activeTab, setActiveTab] = useState("about");
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: teacherData, isLoading, isError } = useGetTutorByIdQuery(id!);
  const [createCheckoutSession] = useCreateCheckoutSessionMutation();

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

  // Handle booking with payment
  const handleBookLesson = async () => {
    if (!id) {
      toast.error("Teacher ID not found");
      return;
    }

    setIsProcessing(true);
    try {
      const response = await createCheckoutSession({
        tutorId: id,
        sessionCount: selectedDuration,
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

  // Helper to format location
  const location =
    [teacher.city, teacher.country].filter(Boolean).join(", ") ||
    "Location not specified";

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
                  disabled={isProcessing}
                  className={`w-full text-white py-3.5 rounded-[12px] font-medium text-[15.5px] transition ${
                    isProcessing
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
                  onClick={() =>
                    (window.location.href = `mailto:${teacher.email}`)
                  }
                  className="w-full border border-gray-300 py-3.5 rounded-[12px] mt-3 font-medium text-[15.5px] text-[#111111] hover:bg-gray-50 transition cursor-pointer"
                >
                  Send Message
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
              <div className="flex border-b border-gray-200">
                <button
                  className={`flex-1 font-medium py-4 transition cursor-pointer ${activeTab === "about" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("about")}
                >
                  About
                </button>
                <button
                  className={`flex-1 font-medium py-4 transition cursor-pointer ${activeTab === "skills" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("skills")}
                >
                  Skills
                </button>
                <button
                  className={`flex-1 font-medium py-4 transition cursor-pointer ${activeTab === "reviews" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("reviews")}
                >
                  Reviews ({teacher.reviews})
                </button>
              </div>

              <div className="mt-8">
                <MotionWrapper key={activeTab} direction="up" delay={0.1}>
                  {activeTab === "about" && (
                    <div className="pt-2">
                      <h2 className="text-[22px] font-semibold text-[#111111]">
                        About Me
                      </h2>
                      <p className="text-[#6B7280] text-[15.5px] leading-[1.8] mt-4">
                        {teacher.description}
                      </p>

                      {teacher.city && teacher.country && (
                        <div className="mt-6 flex items-center gap-2 text-[#6B7280]">
                          <MapPin size={18} />
                          <span>
                            Based in {teacher.city}, {teacher.country}
                          </span>
                        </div>
                      )}

                      <div className="mt-6 flex items-center gap-2 text-[#6B7280]">
                        <Mail size={18} />
                        <span>{teacher.email}</span>
                      </div>

                      <div className="mt-8 p-4 bg-[#F4FAEC] rounded-2xl">
                        <div className="flex items-center gap-2 text-[#0B2117] font-medium">
                          <Award size={18} />
                          Teaching Approach
                        </div>
                        <p className="text-[#6B7280] text-[14px] mt-2">
                          I focus on interactive, hands-on learning tailored to
                          each student's goals. My lessons include practical
                          examples, real-world projects, and continuous feedback
                          to ensure you're making steady progress.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === "skills" && (
                    <div className="pt-2">
                      <h2 className="text-[22px] font-semibold text-[#111111] mb-5">
                        Teaching Skills & Expertise
                      </h2>
                      <div className="grid md:grid-cols-2 gap-4">
                        {teacher.teachingSkills.length > 0 ? (
                          teacher.teachingSkills.map((skill, index) => (
                            <div
                              key={index}
                              className="bg-[#E9F0EC] rounded-[8px] px-5 py-4 flex items-center gap-3 text-[#111111] text-[15.5px]"
                            >
                              <BadgeCheck
                                size={20}
                                strokeWidth={1.5}
                                className="text-[#F59E0B]"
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
                </MotionWrapper>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </div>
  );
}

// // src/pages/TeacherDetailsPage.tsx
// import { useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import {
//   Star,
//   Play,
//   CheckCircle,
//   X,
//   BadgeCheck,
//   GraduationCap,
//   MapPin,
//   BookOpen,
//   Languages,
//   ArrowLeft,
//   Calendar,
//   Clock,
//   Mail,
//   Award,
// } from "lucide-react";
// import MotionWrapper from "@/components/Shared/MotionWrapper";
// import { useGetTutorByIdQuery } from "@/redux/features/home/teacher/tutorsApi";
// import { normalizeTeacher } from "@/redux/features/home/teacher/teacherHelpers";

// export default function TeacherDetailsPage() {
//   const { id } = useParams<{ id: string }>();
//   const [activeTab, setActiveTab] = useState("about");
//   const [showBookingModal, setShowBookingModal] = useState(false);
//   const [selectedDuration, setSelectedDuration] = useState(1);
//   const [bookingStep, setBookingStep] = useState(1);

//   const { data: teacherData, isLoading, isError } = useGetTutorByIdQuery(id!);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-[#f3f4f6] p-6 pt-32">
//         <div className="max-w-7xl mx-auto">
//           <div className="animate-pulse">
//             <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>
//             <div className="grid lg:grid-cols-3 gap-8">
//               <div className="bg-white rounded-[24px] p-6 h-[600px]"></div>
//               <div className="lg:col-span-2 space-y-6">
//                 <div className="bg-white rounded-3xl h-[350px]"></div>
//                 <div className="bg-white rounded-3xl h-[400px]"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (isError || !teacherData) {
//     return (
//       <div className="min-h-screen bg-[#f3f4f6] p-6 pt-32">
//         <div className="max-w-7xl mx-auto text-center">
//           <p className="text-red-600">Teacher not found.</p>
//           <Link to="/teachers" className="text-green-700 underline mt-4 inline-block">
//             ← Back to all teachers
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const teacher = normalizeTeacher(teacherData as any);
//   const totalPrice = teacher.price * selectedDuration;

//   // Helper to format location
//   const location = [teacher.city, teacher.country].filter(Boolean).join(", ") || "Location not specified";

//   return (
//     <div className="min-h-screen bg-[#f3f4f6] p-6 pt-32">
//       <div className="max-w-7xl mx-auto">
//         {/* Back Button */}
//         <MotionWrapper direction="up" delay={0.1}>
//           <Link
//             to="/teachers"
//             className="inline-flex items-center gap-2 text-[#4B5563] bg-white border border-gray-200 px-5 py-2.5 rounded-[12px] font-medium text-[15px] mb-8 hover:bg-gray-50 transition shadow-sm"
//           >
//             <ArrowLeft size={18} />
//             Back to all teachers
//           </Link>
//         </MotionWrapper>

//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* LEFT COLUMN - Teacher Info */}
//           <MotionWrapper direction="right" delay={0.2} className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 h-fit">
//             <div className="flex flex-col items-center">
//               {teacher.image ? (
//                 <img
//                   src={teacher.image}
//                   alt={teacher.name}
//                   className="w-32 h-32 rounded-[16px] object-cover"
//                 />
//               ) : (
//                 <div className="w-32 h-32 rounded-[16px] bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-700 text-3xl font-bold">
//                   {teacher.name.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <h2 className="text-[26px] font-bold text-[#111111] mt-5 flex items-center gap-2">
//                 {teacher.name}
//                 <BadgeCheck className="text-blue-500 fill-blue-500 w-6 h-6" />
//               </h2>
//               <p className="text-[#4B5563] text-center text-[15px] mt-1.5 px-4 leading-snug">
//                 {teacher.subject} Specialist
//               </p>

//               <div className="flex items-center text-[#4B5563] text-[14px] mt-3 gap-1.5">
//                 <MapPin size={16} />
//                 <span>{location}</span>
//               </div>

//               <div className="flex items-center gap-1.5 mt-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     size={18}
//                     className={`${i < Math.floor(teacher.rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-gray-200 text-gray-200"}`}
//                   />
//                 ))}
//                 <span className="text-[#F59E0B] font-medium text-[16px] ml-1">
//                   {teacher.rating}
//                 </span>
//                 <span className="text-[#4B5563] ml-1 text-[15px]">
//                   ({teacher.reviews} reviews)
//                 </span>
//               </div>

//               <div className="w-full space-y-4 mt-8">
//                 <div className="flex items-center gap-3">
//                   <GraduationCap size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     {teacher.experience} of experience
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BookOpen size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     {teacher.lessons}+ Lessons completed
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Languages size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     {teacher.language.join(", ") || "Not specified"}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Clock size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     {teacher.sessionDuration} min sessions
//                   </span>
//                 </div>
//               </div>

//               <div className="mt-8 w-full text-left">
//                 <span className="text-[#4B5563] text-[14px]">From</span>
//                 <h2 className="text-[32px] font-bold text-[#0B2117] leading-none mt-1">
//                   ${teacher.price}<span className="text-[20px] font-medium">/hr</span>
//                 </h2>

//                 <button
//                   onClick={() => setShowBookingModal(true)}
//                   className="w-full bg-[#0B2117] text-white py-3.5 rounded-[12px] mt-6 font-medium text-[15.5px] hover:bg-[#0A1A12] transition"
//                 >
//                   Book Lesson Confirm
//                 </button>
//                 <button
//                   onClick={() => window.location.href = `mailto:${teacher.email}`}
//                   className="w-full border border-gray-300 py-3.5 rounded-[12px] mt-3 font-medium text-[15.5px] text-[#111111] hover:bg-gray-50 transition"
//                 >
//                   Send Message
//                 </button>
//               </div>
//             </div>
//           </MotionWrapper>

//           {/* RIGHT COLUMN - Details */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Video Section */}
//             <MotionWrapper direction="left" delay={0.3} className="relative rounded-3xl overflow-hidden h-[350px]">
//               {teacher.videoUrl ? (
//                 <iframe
//                   src={teacher.videoUrl.replace("watch?v=", "embed/")}
//                   className="w-full h-full"
//                   title={`${teacher.name} introduction video`}
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                 />
//               ) : (
//                 <img
//                   src={teacher.image || "https://images.unsplash.com/photo-1544717305-2782549b5136"}
//                   alt="Teaching"
//                   className="w-full h-full object-cover"
//                 />
//               )}
//               {!teacher.videoUrl && (
//                 <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
//                   <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center">
//                     <Play className="fill-green-600 text-green-600 ml-1" />
//                   </div>
//                 </div>
//               )}
//             </MotionWrapper>

//             {/* About / Reviews Tabs */}
//             <MotionWrapper direction="up" delay={0.4} className="bg-white rounded-3xl p-8 shadow-sm">
//               <div className="flex border-b border-gray-200">
//                 <button
//                   className={`flex-1 font-medium py-4 transition ${activeTab === "about" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
//                   onClick={() => setActiveTab("about")}
//                 >
//                   About
//                 </button>
//                 <button
//                   className={`flex-1 font-medium py-4 transition ${activeTab === "skills" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
//                   onClick={() => setActiveTab("skills")}
//                 >
//                   Skills
//                 </button>
//                 <button
//                   className={`flex-1 font-medium py-4 transition ${activeTab === "reviews" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
//                   onClick={() => setActiveTab("reviews")}
//                 >
//                   Reviews ({teacher.reviews})
//                 </button>
//               </div>

//               <div className="mt-8">
//                 <MotionWrapper key={activeTab} direction="up" delay={0.1}>
//                   {activeTab === "about" && (
//                     <div className="pt-2">
//                       <h2 className="text-[22px] font-semibold text-[#111111]">
//                         About Me
//                       </h2>
//                       <p className="text-[#6B7280] text-[15.5px] leading-[1.8] mt-4">
//                         {teacher.description}
//                       </p>

//                       {teacher.city && teacher.country && (
//                         <div className="mt-6 flex items-center gap-2 text-[#6B7280]">
//                           <MapPin size={18} />
//                           <span>Based in {teacher.city}, {teacher.country}</span>
//                         </div>
//                       )}

//                       <div className="mt-6 flex items-center gap-2 text-[#6B7280]">
//                         <Mail size={18} />
//                         <span>{teacher.email}</span>
//                       </div>

//                       <div className="mt-8 p-4 bg-[#F4FAEC] rounded-2xl">
//                         <div className="flex items-center gap-2 text-[#0B2117] font-medium">
//                           <Award size={18} />
//                           Teaching Approach
//                         </div>
//                         <p className="text-[#6B7280] text-[14px] mt-2">
//                           I focus on interactive, hands-on learning tailored to each student's goals.
//                           My lessons include practical examples, real-world projects, and continuous feedback
//                           to ensure you're making steady progress.
//                         </p>
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "skills" && (
//                     <div className="pt-2">
//                       <h2 className="text-[22px] font-semibold text-[#111111] mb-5">
//                         Teaching Skills & Expertise
//                       </h2>
//                       <div className="grid md:grid-cols-2 gap-4">
//                         {teacher.teachingSkills.length > 0 ? (
//                           teacher.teachingSkills.map((skill, index) => (
//                             <div
//                               key={index}
//                               className="bg-[#E9F0EC] rounded-[8px] px-5 py-4 flex items-center gap-3 text-[#111111] text-[15.5px]"
//                             >
//                               <BadgeCheck
//                                 size={20}
//                                 strokeWidth={1.5}
//                                 className="text-[#F59E0B]"
//                               />
//                               {skill}
//                             </div>
//                           ))
//                         ) : (
//                           <p className="text-[#6B7280]">No specific skills listed.</p>
//                         )}
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "reviews" && (
//                     <div className="pt-2">
//                       <div className="bg-[#EAF1EC] rounded-[16px] px-10 py-8 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-10">
//                         <div className="flex flex-col items-center">
//                           <span className="text-[72px] font-bold text-[#111A24] leading-none mb-2">
//                             {teacher.rating}
//                           </span>
//                           <div className="flex items-center gap-1 mb-2">
//                             {[...Array(5)].map((_, i) => (
//                               <Star
//                                 key={i}
//                                 size={22}
//                                 className={`${i < Math.floor(teacher.rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-gray-300 text-gray-300"}`}
//                               />
//                             ))}
//                           </div>
//                           <span className="text-[#4B5563] text-[15.5px]">
//                             {teacher.reviews} reviews
//                           </span>
//                         </div>
//                       </div>

//                       <div className="mt-10 text-center py-8">
//                         <p className="text-[#6B7280]">
//                           Reviews will appear here once students leave feedback.
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                 </MotionWrapper>
//               </div>
//             </MotionWrapper>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// }
