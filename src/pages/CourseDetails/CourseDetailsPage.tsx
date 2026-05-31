import React, { useState } from "react";
import { Users, Clock, Globe, Star,  Check,  Calendar, Shield } from "lucide-react";
import phone_code_iamge from "../../assets/phone_code_image.png";
import sample_profile_photo from "../../assets/sample_profile_photo.png";

// interface BootcampPageProps {
//   onBack: () => void;
//   onEnroll?: () => void;
//   isEnrolled?: boolean;
// }

export default function CourseDetailsPage(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<"overview" | "curriculum">("overview");

  // Feature specifications list
  const features = [
    "8 live sessions per week",
    "Certificate of completion",
    "Private Discord community",
    "Portfolio of 4 real projects",
    "Lifetime access to recordings",
    "1-on-1 office hours with David",
  ];

  return (
    <div className="w-full space-y-6 mx-auto px-4 sm:px-6 lg:px-8 bg-white py-4 mt-[150px]">
      {/* Back button link */}
      {/* <div className="flex items-center marker-class">
        <button
          id="back-to-course-link"
        //   onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#2F80ED] hover:text-[#1b62cc] transition cursor-pointer bg-transparent border-none p-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to the course</span>
        </button>
      </div> */}

      {/* Hero Header Card - Styled perfectly with clean borders */}
      <div className="w-full bg-white border border-neutral-150 rounded-[24px] p-6 sm:p-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Cover/Thumbnail Image */}
          <div className="w-20 h-20 sm:w-[100px] sm:h-[100px] rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-neutral-150 relative">
            <img
              src={phone_code_iamge}
              alt="Web Development Bootcamp Thumbnail"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Core Info Info */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-none">
                Web Development Bootcamp
              </h1>
              <span className="text-[11px] font-extrabold text-[#D73379] bg-[#FFF0F6] px-3 py-1 rounded-full border border-[#FFF0F6]/10">
                Programming
              </span>
            </div>

            <p className="text-sm sm:text-[14.5px] text-neutral-500 leading-relaxed font-normal max-w-5xl">
              A comprehensive, project-driven bootcamp covering the full web development stack. You'll build real-world applications from scratch — from HTML/CSS foundations to React and Node.js backends. Every week ends with a deployable project you can add to your portfolio.
            </p>

            {/* Micro stats table */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-1 text-xs font-semibold text-neutral-500">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-neutral-400" />
                <span>12 Enrolled</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-neutral-400" />
                <span>6 Week</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-neutral-400" />
                <span>English</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                <span>4.9 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Controls Bar */}
      <div className="flex items-center border-b border-neutral-150 px-1 pt-2">
        <div className="flex gap-4">
          <button
            id="tab-overview"
            onClick={() => setActiveTab("overview")}
            className={`px-5 py-2 text-sm font-bold transition-all relative ${
              activeTab === "overview"
                ? "text-neutral-900"
                : "text-neutral-400 hover:text-neutral-600"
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
            className={`px-5 py-2 text-sm font-bold transition-all relative ${
              activeTab === "curriculum"
                ? "text-neutral-900"
                : "text-neutral-400 hover:text-neutral-600"
            }`}
          >
            Curriculum
            {activeTab === "curriculum" && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-neutral-900 rounded-t" />
            )}
          </button>
        </div>
      </div>

      {/* Two Column Section Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Hand Core Content Pages */}
        <div className="lg:col-span-8 space-y-6">
          {activeTab === "overview" ? (
            <>
              {/* Box 1: What you'll get */}
              <div className="bg-white border border-neutral-150 rounded-[20px] p-6 sm:p-7 space-y-4">
                <h3 className="text-[17px] font-bold text-neutral-900">What you'll get</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-[18px] h-[18px] rounded-full border border-[#FF7A00] flex items-center justify-center text-[#FF7A00] bg-[#FFF8F2] flex-shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="text-sm font-semibold text-neutral-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box 2: Topics covered */}
              <div className="bg-white border border-neutral-150 rounded-[20px] p-6 sm:p-7 space-y-4">
                <h3 className="text-[17px] font-bold text-neutral-900">Topics covered</h3>
                <div className="flex flex-wrap gap-2.5">
                  {["HTML", "CSS", "JavaScript", "React", "Node.js"].map((topic) => (
                    <span
                      key={topic}
                      className="px-4 py-2 bg-[#F3F4F6] hover:bg-[#E5E7EB] transition text-xs font-bold text-neutral-500 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Box 3: Requirements */}
              <div className="bg-white border border-neutral-150 rounded-[20px] p-6 sm:p-7 space-y-4">
                <h3 className="text-[17px] font-bold text-neutral-900">Requirements</h3>
                <ul className="space-y-3 text-sm font-semibold text-neutral-700">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 mt-[7px] flex-shrink-0" />
                    <span>Basic computer skills</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 mt-[7px] flex-shrink-0" />
                    <span>No prior coding experience needed</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 mt-[7px] flex-shrink-0" />
                    <span>Stable internet connection for live sessions</span>
                  </li>
                </ul>
              </div>

              {/* Box 4: Instructor Profile Grid */}
              <div className="bg-white border border-neutral-150 rounded-[20px] p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-[#FFE5ED] border border-neutral-100 relative shadow-sm">
                    <img
                      src={sample_profile_photo}
                      alt="David Don Avatar"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-lg sm:text-xl font-bold text-neutral-900">David Don</h4>
                      {/* Certified check icon in circular badge */}
                      <span className="w-[18px] h-[18px] bg-[#2F80ED] text-white rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white fill-current" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" stroke="currentColor" strokeWidth="2.5" />
                        </svg>
                      </span>
                    </div>

                    {/* Badge */}
                    <span className="inline-block text-[11px] font-bold text-[#E59A18] bg-[#FFF9ED] px-2.5 py-0.5 rounded border border-[#FFEDB3]/35">
                      Programmer
                    </span>

                    <p className="text-xs sm:text-xs text-neutral-500 font-semibold leading-relaxed mt-1">
                      Passionate about making complex concepts simple. 8 years of teaching experience.
                    </p>

                    <div>
                      <button className="inline-flex items-center text-xs font-bold text-[#FF7A00] hover:text-orange-600 transition tracking-wide cursor-pointer bg-transparent border-none p-0">
                        View Profile <span className="ml-1 text-sm">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white border border-neutral-150 rounded-[20px] p-6 sm:p-7 space-y-5">
              {/* Header section matching the image */}
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-[#111827] tracking-tight">
                  Course Curriculum
                </h3>
                <p className="text-xs font-bold text-neutral-400 tracking-wide uppercase">
                  8 weeks • 32 topics
                </p>
              </div>

              {/* Stack of lesson cards matching the visual spec */}
              <div className="space-y-3 pt-2">
                {[
                  { title: "HTML & CSS Foundations", lesson: "Lesson 1" },
                  { title: "JavaScript Essentials", lesson: "Lesson 2" },
                  { title: "React Fundamentals", lesson: "Lesson 3" },
                  { title: "Node.js & Express", lesson: "Lesson 3" },
                  { title: "Databases", lesson: "Lesson 4" },
                  { title: "Full-Stack Project", lesson: "Lesson 5" },
                  { title: "Full-Stack Project", lesson: "Lesson 6" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="w-full bg-[#f8f9fa] hover:bg-[#f1f3f5] transition-colors duration-150 border border-neutral-100/60 rounded-xl p-4 sm:p-[18px]"
                  >
                    <h4 className="text-sm sm:text-[15px] font-bold text-neutral-800 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs font-bold text-neutral-400 mt-1 uppercase tracking-wider">
                      {item.lesson}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Hand Sticky Register Details Box */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-0 bg-white border border-neutral-200 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
          {/* Main info card padding */}
          <div className="p-6 space-y-5">
            <div>
              <h2 className="text-lg sm:text-[19px] font-extrabold text-neutral-900 tracking-tight leading-tight">
                Web Development Bootcamp
              </h2>
              <p className="text-xs sm:text-[12.5px] text-neutral-400 font-semibold mt-1">
                with <span className="text-[#FF7A00] font-bold">David Chen</span>
              </p>
            </div>

            {/* Price display container */}
            <div className="space-y-0.5">
              <span className="text-3xl sm:text-4xl font-black text-[#0f4d3a] tracking-tight">
                $169
              </span>
              <p className="text-[11px] text-neutral-400 font-semibold tracking-wide lowercase">
                one-time • full course access
              </p>
            </div>

            {/* Enrolled progress meter */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[11px] font-extrabold text-[#525252]">
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-neutral-400" />
                  Enrolled
                </span>
                <span>12/15 students</span>
              </div>
              <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-[#0f4d3a] h-full rounded-full transition-all duration-300" style={{ width: "80%" }} />
              </div>
            </div>

            {/* Specifications specifications definitions list */}
            <div className="space-y-2.5 pt-3 text-xs sm:text-[12.5px]">
              <div className="flex justify-between items-center font-semibold">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400" /> Starts
                </span>
                <span className="text-neutral-700 font-bold">May 20, 2026</span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" /> Duration
                </span>
                <span className="text-neutral-700 font-bold">6 week</span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400" /> Schedule
                </span>
                <span className="text-neutral-700 font-bold text-right">Tue & Thu • 6:00 PM – 8:00 PM (EDT)</span>
              </div>
              <div className="flex justify-between items-center font-semibold">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-neutral-400" /> Language
                </span>
                <span className="text-neutral-700 font-bold">English</span>
              </div>
            </div>

            {/* CTA action button */}
            <div className="pt-2 space-y-2.5">
                                    {/* // ${
                    //     isEnrolled
                    //         ? "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/10"
                    //         : "bg-[#0f4d3a] hover:bg-[#0a3226] text-white shadow-emerald-900/10"
                    //     } */}
              <button
                id="sidebar-pay-btn"
                // onClick={onEnroll}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide transition shadow-lg flex items-center justify-center gap-2 cursor-pointer `
            
            }
              >
                {/* <span>{isEnrolled ? "Cancel Enrollment" : "Continue payment"}</span> */}
                <span className="font-semibold">→</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                <Shield className="w-3.5 h-3.5 text-neutral-400" />
                <span>Secure payment</span>
              </div>
            </div>
          </div>

          {/* Checklist footer block section */}
          <div className="border-t border-neutral-100 bg-neutral-50/55 px-6 py-5 space-y-3">
            {features.map((perk, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-[12.5px] font-semibold">
                <div className="w-4 h-4 rounded-full border border-[#FF7A00] flex items-center justify-center text-[#FF7A00] bg-[#FFF8F2] flex-shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                </div>
                <span className="text-neutral-600">{perk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
