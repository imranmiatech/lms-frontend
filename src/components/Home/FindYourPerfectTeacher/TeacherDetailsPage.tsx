// src/pages/TeacherDetailsPage.tsx
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Star,
  Play,
  CheckCircle,
  X,
  BadgeCheck,
  GraduationCap,
  MapPin,
  BookOpen,
  Languages,
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  Award,
} from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import { useGetTutorByIdQuery } from "@/redux/features/home/teacher/tutorsApi";
import { normalizeTeacher } from "@/redux/features/home/teacher/teacherHelpers";


export default function TeacherDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState("about");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [bookingStep, setBookingStep] = useState(1);

  const { data: teacherData, isLoading, isError } = useGetTutorByIdQuery(id!);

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
          <Link to="/teachers" className="text-green-700 underline mt-4 inline-block">
            ← Back to all teachers
          </Link>
        </div>
      </div>
    );
  }

  const teacher = normalizeTeacher(teacherData as any);
  const totalPrice = teacher.price * selectedDuration;

  const handleBooking = () => {
    setBookingStep(2);
    setTimeout(() => {
      setShowBookingModal(false);
      setBookingStep(1);
      alert("Booking request sent! The teacher will confirm within 24 hours.");
    }, 1500);
  };

  // Helper to format location
  const location = [teacher.city, teacher.country].filter(Boolean).join(", ") || "Location not specified";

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
          <MotionWrapper direction="right" delay={0.2} className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 h-fit">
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

              <div className="mt-8 w-full text-left">
                <span className="text-[#4B5563] text-[14px]">From</span>
                <h2 className="text-[32px] font-bold text-[#0B2117] leading-none mt-1">
                  ${teacher.price}<span className="text-[20px] font-medium">/hr</span>
                </h2>

                <button
                  onClick={() => setShowBookingModal(true)}
                  className="w-full bg-[#0B2117] text-white py-3.5 rounded-[12px] mt-6 font-medium text-[15.5px] hover:bg-[#0A1A12] transition"
                >
                  Book Lesson
                </button>
                <button 
                  onClick={() => window.location.href = `mailto:${teacher.email}`}
                  className="w-full border border-gray-300 py-3.5 rounded-[12px] mt-3 font-medium text-[15.5px] text-[#111111] hover:bg-gray-50 transition"
                >
                  Send Message
                </button>
              </div>
            </div>
          </MotionWrapper>

          {/* RIGHT COLUMN - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Section */}
            <MotionWrapper direction="left" delay={0.3} className="relative rounded-3xl overflow-hidden h-[350px]">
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
                  src={teacher.image || "https://images.unsplash.com/photo-1544717305-2782549b5136"}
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
            <MotionWrapper direction="up" delay={0.4} className="bg-white rounded-3xl p-8 shadow-sm">
              <div className="flex border-b border-gray-200">
                <button
                  className={`flex-1 font-medium py-4 transition ${activeTab === "about" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("about")}
                >
                  About
                </button>
                <button
                  className={`flex-1 font-medium py-4 transition ${activeTab === "skills" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
                  onClick={() => setActiveTab("skills")}
                >
                  Skills
                </button>
                <button
                  className={`flex-1 font-medium py-4 transition ${activeTab === "reviews" ? "border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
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
                          <span>Based in {teacher.city}, {teacher.country}</span>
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
                          I focus on interactive, hands-on learning tailored to each student's goals.
                          My lessons include practical examples, real-world projects, and continuous feedback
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
                          <p className="text-[#6B7280]">No specific skills listed.</p>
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

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowBookingModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>

            {bookingStep === 1 ? (
              <>
                <h2 className="text-2xl font-bold mb-4">Book a Lesson</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Teacher
                    </label>
                    <p className="text-gray-900">
                      {teacher.name} - {teacher.subject}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration ({teacher.sessionDuration} min sessions)
                    </label>
                    <select
                      className="w-full border rounded-lg px-3 py-2"
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(parseInt(e.target.value))}
                    >
                      <option value={1}>1 hour - ${teacher.price}</option>
                      <option value={2}>2 hours - ${teacher.price * 2}</option>
                      <option value={3}>3 hours - ${teacher.price * 3}</option>
                      <option value={4}>4 hours - ${teacher.price * 4}</option>
                    </select>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-semibold">Total: ${totalPrice}</p>
                    <p className="text-sm text-gray-500">
                      Price per hour: ${teacher.price}
                    </p>
                  </div>
                  <button
                    onClick={handleBooking}
                    className="w-full bg-[#0B3B2E] text-white py-3 rounded-lg font-medium hover:bg-[#0a3328] transition"
                  >
                    Confirm Booking
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Booking Request Sent!
                </h3>
                <p className="text-gray-500">
                  We'll notify you once the teacher confirms your lesson.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// // pages/TeacherDetailsPage.jsx
// import { useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";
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
// } from "lucide-react";
// import MotionWrapper from "@/components/Shared/MotionWrapper";

// export default function TeacherDetailsPage() {
//   const { id } = useParams();
//   const [activeTab, setActiveTab] = useState("about");
//   const [showBookingModal, setShowBookingModal] = useState(false);
//   const [selectedDuration, setSelectedDuration] = useState(1);
//   const [bookingStep, setBookingStep] = useState(1);

//   const teacher = teachers.find((item) => item.id === Number(id));

//   if (!teacher) {
//     return (
//       <div className="min-h-screen bg-[#f3f4f6] p-6 ">
//         <div className="max-w-7xl mx-auto text-center">
//           <p className="text-gray-600">Teacher not found.</p>
//           <Link
//             to="/teachers"
//             className="text-green-700 underline mt-4 inline-block"
//           >
//             ← Back to all teachers
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const totalPrice = teacher.price * selectedDuration;

//   const handleBooking = () => {
//     setBookingStep(2);
//     setTimeout(() => {
//       setShowBookingModal(false);
//       setBookingStep(1);
//       alert("Booking request sent! The teacher will confirm within 24 hours.");
//     }, 1500);
//   };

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
//               <img
//                 src={teacher.image}
//                 alt={teacher.name}
//                 className="w-32 h-32 rounded-[16px] object-cover"
//               />
//               <h2 className="text-[26px] font-bold text-[#111111] mt-5 flex items-center gap-2">
//                 {teacher.name}
//                 <BadgeCheck className="text-blue-500 fill-blue-500 w-6 h-6" />
//               </h2>
//               <p className="text-[#4B5563] text-center text-[15px] mt-1.5 px-4 leading-snug">
//                 Senior Software Engineer & Programming Instructor
//               </p>

//               <div className="flex items-center text-[#4B5563] text-[14px] mt-3 gap-1.5">
//                 <MapPin size={16} />
//                 <span>San Francisco, CA, USA</span>
//               </div>

//               <div className="flex items-center gap-1.5 mt-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     size={18}
//                     className="fill-[#F59E0B] text-[#F59E0B]"
//                   />
//                 ))}
//                 <span className="text-[#F59E0B] font-medium text-[16px] ml-1">
//                   4.8
//                 </span>
//                 <span className="text-[#4B5563] ml-1 text-[15px]">
//                   (112 reviews)
//                 </span>
//               </div>

//               <div className="w-full space-y-4 mt-8">
//                 <div className="flex items-center gap-3">
//                   <GraduationCap size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     8 Years of experience
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BookOpen size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     200+ Lessons completed
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Languages size={20} className="text-[#F59E0B]" />
//                   <span className="text-[#4B5563] text-[15px]">
//                     English, Hindi, Arabic
//                   </span>
//                 </div>
//               </div>

//               <div className="mt-8 w-full text-left">
//                 <span className="text-[#4B5563] text-[14px]">From</span>
//                 <h2 className="text-[32px] font-bold text-[#0B2117] leading-none mt-1">
//                   $29<span className="text-[20px] font-medium">/hr</span>
//                 </h2>

//                 <button
//                   onClick={() => setShowBookingModal(true)}
//                   className="w-full bg-[#0B2117] text-white py-3.5 rounded-[12px] mt-6 font-medium text-[15.5px] hover:bg-[#0A1A12] transition"
//                 >
//                   Book Lesson
//                 </button>
//                 <button className="w-full border border-gray-300 py-3.5 rounded-[12px] mt-3 font-medium text-[15.5px] text-[#111111] hover:bg-gray-50 transition">
//                   Send Message
//                 </button>
//               </div>
//             </div>
//           </MotionWrapper>

//           {/* RIGHT COLUMN - Details */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Video Section */}
//             <MotionWrapper direction="left" delay={0.3} className="relative rounded-3xl overflow-hidden h-[350px]">
//               <img
//                 src="https://images.unsplash.com/photo-1544717305-2782549b5136"
//                 alt="Teaching"
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
//                 <button className="bg-white w-16 h-16 rounded-full flex items-center justify-center hover:scale-110 transition">
//                   <Play className="fill-green-600 text-green-600 ml-1" />
//                 </button>
//               </div>
//             </MotionWrapper>

//             {/* About / Reviews / Availability Tabs */}
//             <MotionWrapper direction="up" delay={0.4} className="bg-white rounded-3xl p-8 shadow-sm">
//               <div className="flex border-b border-gray-200">
//                 <button
//                   className={`flex-1 font-medium py-4 transition ${activeTab === "about" ? "bg-gray-100 border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
//                   onClick={() => setActiveTab("about")}
//                 >
//                   About
//                 </button>
//                 <button
//                   className={`flex-1 font-medium py-4 transition ${activeTab === "reviews" ? "bg-gray-100 border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
//                   onClick={() => setActiveTab("reviews")}
//                 >
//                   Reviews ({teacher.reviews || 160})
//                 </button>
//                 <button
//                   className={`flex-1 font-medium py-4 transition ${activeTab === "availability" ? "bg-gray-100 border-b-2 border-[#0B2117] text-[#0B2117]" : "text-gray-500 hover:text-gray-700"}`}
//                   onClick={() => setActiveTab("availability")}
//                 >
//                   Availability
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
//                         Hi! I'm David, a full-stack developer with over 10 years
//                         of experience in the tech industry. I've worked at
//                         companies like Google and Microsoft, and I'm passionate
//                         about teaching others to code. I specialize in JavaScript,
//                         React, Node.js, and Python. My teaching style is hands-on
//                         and project-based - we'll build real applications together
//                         while learning fundamental concepts. Whether you're a
//                         complete beginner or looking to level up your skills, I'll
//                         create a personalized learning plan tailored to your goals
//                         and pace.
//                       </p>
//                       <ul className="space-y-4 mt-6 text-[#6B7280] text-[15.5px]">
//                         <li className="flex items-start gap-3">
//                           <span className="text-gray-400 mt-1.5 text-xs">●</span>
//                           <span>
//                             Project-based learning with real-world applications
//                           </span>
//                         </li>
//                         <li className="flex items-start gap-3">
//                           <span className="text-gray-400 mt-1.5 text-xs">●</span>
//                           <span>
//                             Step-by-step explanations with visual diagrams
//                           </span>
//                         </li>
//                         <li className="flex items-start gap-3">
//                           <span className="text-gray-400 mt-1.5 text-xs">●</span>
//                           <span>Code reviews and best practices feedback</span>
//                         </li>
//                       </ul>

//                       {/* Skills */}
//                       <div className="mt-10">
//                         <h2 className="text-[22px] font-semibold text-[#111111] mb-5">
//                           Teaching Skill
//                         </h2>
//                         <div className="grid md:grid-cols-2 gap-4">
//                           {[
//                             "JavaScript & ES6+",
//                             "React & Next.js",
//                             "Node.js & Express",
//                             "Python & Django",
//                             "Database Design (SQL & NoSQL)",
//                             "Git & Version Control",
//                             "API Development",
//                             "Algorithm & Data Structures",
//                           ].map((skill, index) => (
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
//                           ))}
//                         </div>
//                       </div>

//                       {/* Credentials & Experience */}
//                       <div className="mt-10">
//                         <h2 className="text-[22px] font-semibold text-[#111111] mb-5">
//                           Credentials & Experience
//                         </h2>
//                         <div className="space-y-3">
//                           {[
//                             "BS Computer Science, Stanford University",
//                             "MS Computer Science, Stanford University",
//                           ].map((cred, index) => (
//                             <div
//                               key={index}
//                               className="bg-[#EEF1F5] rounded-[8px] px-5 py-4 flex items-center gap-3 text-[#111111] text-[15.5px]"
//                             >
//                               <GraduationCap
//                                 size={20}
//                                 strokeWidth={1.5}
//                                 className="text-[#0B2117]"
//                               />
//                               {cred}
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "reviews" && (
//                     <div className="pt-2">
//                       {/* Rating Summary Block */}
//                       <div className="bg-[#EAF1EC] rounded-[16px] px-10 py-8 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-10">
//                         <div className="flex flex-col items-center">
//                           <span className="text-[72px] font-bold text-[#111A24] leading-none mb-2">
//                             5
//                           </span>
//                           <div className="flex items-center gap-1 mb-2">
//                             {[...Array(5)].map((_, i) => (
//                               <Star
//                                 key={i}
//                                 size={22}
//                                 className="fill-[#F59E0B] text-[#F59E0B]"
//                               />
//                             ))}
//                           </div>
//                           <span className="text-[#4B5563] text-[15.5px]">
//                             850 reviews
//                           </span>
//                         </div>

//                         <div className="flex-1 w-full max-w-[500px] flex flex-col gap-2.5 mt-2">
//                           {[
//                             { star: 5, count: 820, percent: 95 },
//                             { star: 4, count: 25, percent: 10 },
//                             { star: 3, count: 5, percent: 2 },
//                             { star: 2, count: 0, percent: 0 },
//                             { star: 1, count: 0, percent: 0 },
//                           ].map((row) => (
//                             <div
//                               key={row.star}
//                               className="flex items-center gap-4 w-full"
//                             >
//                               <div className="flex items-center gap-1.5 w-[36px] justify-end">
//                                 <span className="text-[#4B5563] text-[15px] font-medium">
//                                   {row.star}
//                                 </span>
//                                 <Star
//                                   size={14}
//                                   className="fill-[#F59E0B] text-[#F59E0B]"
//                                 />
//                               </div>
//                               <div className="flex-1 h-[6px] bg-[#E2E8F0] rounded-full overflow-hidden">
//                                 <div
//                                   className="h-full bg-[#F59E0B] rounded-full"
//                                   style={{ width: `${row.percent}%` }}
//                                 ></div>
//                               </div>
//                               <span className="text-[#4B5563] text-[15px] w-[36px] text-right">
//                                 {row.count}
//                               </span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Reviews List */}
//                       <div className="mt-10 space-y-8">
//                         {[
//                           {
//                             name: "Sarah Johnson",
//                             img: "https://i.pravatar.cc/100?img=1",
//                             lessons: "24 lessons completed",
//                             date: "May 10, 2026",
//                             text: "David is an exceptional teacher! He breaks down complex concepts into easy-to-understand pieces. My coding skills have improved dramatically in just 2 months.",
//                           },
//                           {
//                             name: "Michael Torres",
//                             img: "https://i.pravatar.cc/100?img=11",
//                             lessons: "18 lessons completed",
//                             date: "May 5, 2026",
//                             text: "Best programming teacher on the platform. Very patient and knowledgeable. He helped me land my first developer job!",
//                           },
//                           {
//                             name: "Emily Chen",
//                             img: "https://i.pravatar.cc/100?img=5",
//                             lessons: "12 lessons completed",
//                             date: "April 28, 2026",
//                             text: "David explains everything clearly and provides great real-world examples. Highly recommend for anyone learning web development.",
//                           },
//                           {
//                             name: "James Wilson",
//                             img: "https://i.pravatar.cc/100?img=12",
//                             lessons: "30 lessons completed",
//                             date: "April 22, 2026",
//                             text: "Excellent teacher with deep knowledge of JavaScript and React. His project-based approach really helps concepts stick.",
//                           },
//                           {
//                             name: "Anna Martinez",
//                             img: "https://i.pravatar.cc/100?img=9",
//                             lessons: "8 lessons completed",
//                             date: "April 15, 2026",
//                             text: "Great teacher! Very professional and well-prepared for each lesson. The only minor issue is sometimes lessons run a bit over time.",
//                           },
//                         ].map((review, index) => (
//                           <div
//                             key={index}
//                             className="border-b border-gray-100 pb-8 last:border-0"
//                           >
//                             <div className="flex items-start justify-between">
//                               <div className="flex gap-4">
//                                 <img
//                                   src={review.img}
//                                   alt={review.name}
//                                   className="w-[52px] h-[52px] rounded-lg object-cover"
//                                 />
//                                 <div>
//                                   <h3 className="font-semibold text-[#111111] text-[16px]">
//                                     {review.name}
//                                   </h3>
//                                   <p className="text-[#6B7280] text-[13.5px] mt-0.5">
//                                     {review.lessons}
//                                   </p>
//                                 </div>
//                               </div>
//                               <div className="flex flex-col items-end">
//                                 <div className="flex gap-0.5">
//                                   {[...Array(5)].map((_, i) => (
//                                     <Star
//                                       key={i}
//                                       size={15}
//                                       className="fill-[#F59E0B] text-[#F59E0B]"
//                                     />
//                                   ))}
//                                 </div>
//                                 <p className="text-[#6B7280] text-[13px] mt-1">
//                                   {review.date}
//                                 </p>
//                               </div>
//                             </div>
//                             <p className="text-[#6B7280] text-[15.5px] leading-[1.6] mt-4 max-w-[750px]">
//                               {review.text}
//                             </p>
//                           </div>
//                         ))}
//                       </div>

//                       {/* Load More */}
//                       <button className="w-full mt-2 py-3.5 border border-gray-300 rounded-[12px] font-medium text-[#111111] hover:bg-gray-50 transition">
//                         Load more
//                       </button>
//                     </div>
//                   )}

//                   {activeTab === "availability" && (
//                     <div className="pt-2">
//                       {/* Next Available Banner */}
//                       <div className="bg-[#F4FAEC] rounded-[16px] p-6 mb-8">
//                         <div className="flex items-center gap-2 text-[#0B2117] font-medium text-[15.5px]">
//                           <Calendar size={18} />
//                           Next Available
//                         </div>
//                         <div className="text-[#F59E0B] text-[20px] font-medium mt-1">
//                           Today at 3:00 PM
//                         </div>
//                       </div>

//                       {/* Typical Availability */}
//                       <h2 className="text-[20px] font-semibold text-[#111111] mb-5">
//                         Typical Availability
//                       </h2>

//                       <div className="space-y-4">
//                         <div className="bg-[#F3F4F6] rounded-[12px] p-5">
//                           <div className="text-[#111111] font-medium text-[15.5px]">
//                             Timezone
//                           </div>
//                           <div className="text-[#6B7280] text-[15px] mt-1">
//                             PST (UTC-8)
//                           </div>
//                         </div>

//                         <div className="bg-[#F3F4F6] rounded-[12px] p-5">
//                           <div className="text-[#111111] font-medium text-[15.5px]">
//                             Monday - Friday
//                           </div>
//                           <div className="text-[#6B7280] text-[15px] mt-1">
//                             9:00 AM - 9:00 PM
//                           </div>
//                         </div>

//                         <div className="bg-[#F3F4F6] rounded-[12px] p-5">
//                           <div className="text-[#111111] font-medium text-[15.5px]">
//                             Saturday - Sunday
//                           </div>
//                           <div className="text-[#6B7280] text-[15px] mt-1">
//                             10:00 AM - 6:00 PM
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </MotionWrapper>
//               </div>
//             </MotionWrapper>
//           </div>
//         </div>
//       </div>

//       {/* Booking Modal */}
//       {showBookingModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
//             <button
//               onClick={() => setShowBookingModal(false)}
//               className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
//             >
//               <X size={20} />
//             </button>

//             {bookingStep === 1 ? (
//               <>
//                 <h2 className="text-2xl font-bold mb-4">Book a Lesson</h2>
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Teacher
//                     </label>
//                     <p className="text-gray-900">
//                       {teacher.name} - {teacher.subject}
//                     </p>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Duration
//                     </label>
//                     <select
//                       className="w-full border rounded-lg px-3 py-2"
//                       value={selectedDuration}
//                       onChange={(e) =>
//                         setSelectedDuration(parseInt(e.target.value))
//                       }
//                     >
//                       <option value={1}>1 hour - ${teacher.price}</option>
//                       <option value={2}>2 hours - ${teacher.price * 2}</option>
//                       <option value={3}>3 hours - ${teacher.price * 3}</option>
//                       <option value={4}>4 hours - ${teacher.price * 4}</option>
//                     </select>
//                   </div>
//                   <div className="bg-gray-50 p-4 rounded-lg">
//                     <p className="font-semibold">Total: ${totalPrice}</p>
//                     <p className="text-sm text-gray-500">
//                       Price per hour: ${teacher.price}
//                     </p>
//                   </div>
//                   <button
//                     onClick={handleBooking}
//                     className="w-full bg-[#0B3B2E] text-white py-3 rounded-lg font-medium hover:bg-[#0a3328] transition"
//                   >
//                     Confirm Booking
//                   </button>
//                 </div>
//               </>
//             ) : (
//               <div className="text-center py-8">
//                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <CheckCircle size={32} className="text-green-600" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">
//                   Booking Request Sent!
//                 </h3>
//                 <p className="text-gray-500">
//                   We'll notify you once the teacher confirms your lesson.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
