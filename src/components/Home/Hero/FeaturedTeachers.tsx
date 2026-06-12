
// src/components/Home/FeaturedTeachers.tsx
import { Link } from "react-router-dom";
import { useGetTutorsQuery } from "@/redux/features/user/tutorsApi";
import {
  GraduationCap,
  Languages,
  FileText,
  Star,
  BadgeCheck,
} from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import { NormalizedTeacher, normalizeTeacher } from "@/redux/features/home/teacher/teacherHelpers";

const FeaturedTeachers = () => {
  const { data: tutorsData, isLoading, isError } = useGetTutorsQuery({ page: 1, limit: 3 });
  
  let featuredTeachers: NormalizedTeacher[] = [];
  
  if (tutorsData?.data && tutorsData.data.length > 0) {
    featuredTeachers = tutorsData.data.map(normalizeTeacher);
  }

  if (isLoading) {
    return (
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-[32px] p-6 h-[500px]">
                  <div className="animate-pulse">
                    <div className="w-[124px] h-[124px] bg-gray-200 rounded-2xl mx-auto"></div>
                    <div className="h-6 bg-gray-200 rounded w-32 mx-auto mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isError || featuredTeachers.length === 0) {
    return null; // Don't show section if no teachers available
  }

  return (
    <section className="bg-gray-50 py-16 px-4">
      <MotionWrapper direction="up" delay={0.1} className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Featured Teachers</h2>
        <p className="text-gray-500 mt-2">
          Explore our best teachers and book classes you want
        </p>
      </MotionWrapper>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {featuredTeachers.map((teacher, index) => (
          <MotionWrapper
            key={teacher.id}
            direction="up"
            delay={0.2 + index * 0.15}
            className="bg-white rounded-[32px] p-4 sm:p-6 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300"
          >
            {/* Top Section: Image and Name/Desc */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5">
              {teacher.image ? (
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-[120px] h-[120px] sm:w-[124px] sm:h-[124px] rounded-2xl object-cover shrink-0"
                />
              ) : (
                <div className="w-[120px] h-[120px] sm:w-[124px] sm:h-[124px] rounded-2xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-700 text-3xl font-bold shrink-0">
                  {teacher.name?.charAt(0) ?? "T"}
                </div>
              )}
              <div className="flex flex-col min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1">
                  <h3 className="font-bold text-[20px] sm:text-[24px] text-[#061A14] leading-tight">
                    {teacher.name}
                  </h3>
                  <BadgeCheck
                    className="w-[20px] h-[20px] text-[#1D9BF0] fill-[#1D9BF0] shrink-0"
                    stroke="white"
                    strokeWidth={2}
                  />
                </div>

                <div className="mt-2 mb-3 flex justify-center sm:justify-start">
                  <span className="inline-block bg-[#FDF0E1] text-[#705D4A] text-[13px] font-medium px-3 py-1 rounded-full">
                    {teacher.subject}
                  </span>
                </div>

                <p className="text-xs text-gray-600 leading-snug line-clamp-2">
                  {teacher.description.slice(0, 85)}...
                </p>
              </div>
            </div>

            {/* Middle Section: Details and Price */}
            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 sm:gap-0 mt-7 px-1">
              <div className="space-y-2.5 sm:space-y-3.5 flex flex-col items-center sm:items-start w-full sm:w-auto">
                <div className="flex items-center gap-3 text-[#E68A45]">
                  <GraduationCap className="w-5 h-5" strokeWidth={2} />
                  <span className="text-xs text-gray-600">
                    {teacher.experience} experience
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[#E68A45]">
                  <Languages className="w-5 h-5" strokeWidth={2} />
                  <span className="text-xs text-gray-600">
                    {teacher.language.slice(0, 2).join(", ") || "Not specified"}
                  </span>
                </div>
              </div>

              <div className="text-center sm:text-right w-full sm:w-auto">
                <p className="text-xs text-gray-600 mb-1">From</p>
                <p className="text-2xl font-bold text-[#0E3128] leading-none">
                  ${teacher.price}/hr
                </p>
              </div>
            </div>

            {/* Stats Box */}
            <div className="flex items-center justify-between mt-6 bg-[#F3F5F4] rounded-2xl p-3 px-4 sm:p-4 sm:px-5 w-full">
              <div className="flex flex-1 items-center gap-2 sm:gap-3.5 min-w-0">
                <FileText
                  className="w-5 h-5 sm:w-6 sm:h-6 text-[#061A14] shrink-0"
                  strokeWidth={1.8}
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-[15px] sm:text-[17px] text-[#061A14] leading-tight truncate">
                    {teacher.lessons} Lessons
                  </span>
                  <span className="text-[12px] sm:text-[14px] text-gray-500 mt-0.5 truncate">
                    Completed
                  </span>
                </div>
              </div>

              <div className="w-px h-10 bg-gray-200 mx-2 sm:mx-4 shrink-0"></div>

              <div className="flex flex-1 items-center gap-2 sm:gap-3.5 justify-center pl-1 sm:pl-2 min-w-0">
                <Star
                  className="w-6 h-6 sm:w-7 sm:h-7 text-[#F28C28] fill-[#F28C28] shrink-0"
                  strokeWidth={1}
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-[15px] sm:text-[17px] text-[#F28C28] leading-tight">
                    {teacher.rating}
                  </span>
                  <span className="text-[12px] sm:text-[14px] text-gray-500 mt-0.5 truncate">
                    {teacher.reviews} reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-7">
              <Link to={`/teachers/${teacher.id}`} className="flex-1">
                <button className="w-full bg-[#0B251C] text-white py-3.5 rounded-[12px] font-medium text-[15px] hover:bg-[#071411] transition-colors shadow-sm">
                  Book Now
                </button>
              </Link>
              <Link to={`/teachers/${teacher.id}`} className="flex-1">
                <button className="w-full border border-gray-900 text-[#0B251C] py-3.5 rounded-[12px] font-medium text-[15px] hover:bg-gray-50 transition-colors">
                  View Profile
                </button>
              </Link>
            </div>
          </MotionWrapper>
        ))}
      </div>

      {/* View All Teachers Button */}
      <MotionWrapper direction="up" delay={0.6} className="text-center mt-12">
        <Link to="/teachers">
          <button className="bg-[#0C211D] text-white px-8 py-3 rounded-[12px] hover:bg-[#071411] font-semibold transition">
            View All Teachers
          </button>
        </Link>
      </MotionWrapper>
    </section>
  );
};

export default FeaturedTeachers;


// import { Link } from "react-router-dom";
// import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";
// import { useGetTutorsQuery } from "@/redux/features/user/tutorsApi";
// import {
//   GraduationCap,
//   Languages,
//   FileText,
//   Star,
//   BadgeCheck,
// } from "lucide-react";
// import MotionWrapper from "@/components/Shared/MotionWrapper";

// const FeaturedTeachers = () => {
//   // Try fetching featured tutors from the API (limit to 3). Fall back to local data.
//   const { data: tutorsData } = useGetTutorsQuery({ page: 1, limit: 3 });

//   // Normalize API tutor objects to the shape expected by this component.
//   const apiTeachers = tutorsData?.data?.map((t: any) => {
//     const profile = t.profile || {};
//     const languageField = profile.languageExpertise ?? profile.language ?? profile.languageExpertise;
//     const languageArray = Array.isArray(languageField)
//       ? languageField
//       : languageField
//       ? String(languageField).split(",").map((s) => s.trim())
//       : [];

//     return {
//       id: t.id,
//       image: profile.avatarUrl || profile.videoUrl || null,
//       name: t.fullName || t.email || "Tutor",
//       subject: profile.teachingCategory || "",
//       description: profile.bio || profile.aboutMe || "",
//       experience: profile.yearOfExperience || profile.sessionDuration || 0,
//       language: languageArray,
//       price: profile.pricePerHour || profile.pricePerHour || 0,
//       lessons: profile.totalLessons || 0,
//       rating: profile.averageRating || 0,
//       reviews: profile.totalReviews || 0,
//     };
//   });

//   const featuredTeachers = apiTeachers && apiTeachers.length > 0 ? apiTeachers.slice(0, 3) : teachers.slice(0, 3);

//   return (
//     <section className="bg-gray-50 py-16 px-4">
//       <MotionWrapper direction="up" delay={0.1} className="max-w-7xl mx-auto text-center mb-12">
//         <h2 className="text-4xl font-bold">Featured Teachers</h2>
//         <p className="text-gray-500 mt-2">
//           Explore our best teachers and book classes you want
//         </p>
//       </MotionWrapper>

//       <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
//         {featuredTeachers.map((teacher, index) => (
//           <MotionWrapper
//             key={teacher.id}
//             direction="up"
//             delay={0.2 + index * 0.15}
//             className="bg-white rounded-[32px] p-4 sm:p-6 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300"
//           >
//             {/* Top Section: Image and Name/Desc */}
//             <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5">
//                   {teacher.image ? (
//                     <img
//                       src={teacher.image}
//                       alt={teacher.name}
//                       className="w-[120px] h-[120px] sm:w-[124px] sm:h-[124px] rounded-2xl object-cover shrink-0"
//                     />
//                   ) : (
//                     <div className="w-[120px] h-[120px] sm:w-[124px] sm:h-[124px] rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 shrink-0">
//                       {teacher.name?.charAt(0) ?? "T"}
//                     </div>
//                   )}
//               <div className="flex flex-col min-w-0">
//                 <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1">
//                   <h3 className="font-bold text-[20px] sm:text-[24px] text-[#061A14] leading-tight">
//                     {teacher.name}
//                   </h3>
//                   <BadgeCheck
//                     className="w-[20px] h-[20px] text-[#1D9BF0] fill-[#1D9BF0] shrink-0"
//                     stroke="white"
//                     strokeWidth={2}
//                   />
//                 </div>

//                 <div className="mt-2 mb-3 flex justify-center sm:justify-start">
//                   <span className="inline-block bg-[#FDF0E1] text-[#705D4A] text-[13px] font-medium px-3 py-1 rounded-full">
//                     {teacher.subject}
//                   </span>
//                 </div>

//                 <p className="text-xs text-gray-600 leading-snug">
//                   {(teacher.description || "").slice(0, 85)}...
//                 </p>
//               </div>
//             </div>

//             {/* Middle Section: Details and Price */}
//             <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 sm:gap-0 mt-7 px-1">
//               <div className="space-y-2.5 sm:space-y-3.5 flex flex-col items-center sm:items-start w-full sm:w-auto">
//                 <div className="flex items-center gap-3 text-[#E68A45]">
//                   <GraduationCap className="w-5 h-5" strokeWidth={2} />
//                   <span className="text-xs text-gray-600">
//                     {teacher.experience} experience
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3 text-[#E68A45]">
//                   <Languages className="w-5 h-5" strokeWidth={2} />
//                   <span className="text-xs text-gray-600">
//                     {(teacher.language || []).slice(0, 3).join(", ")}
//                   </span>
//                 </div>
//               </div>

//               <div className="text-center sm:text-right w-full sm:w-auto">
//                 <p className="text-xs text-gray-600 mb-1">From</p>
//                 <p className="text-2xl font-bold text-[#0E3128] leading-none">
//                   ${teacher.price}/hr
//                 </p>
//               </div>
//             </div>

//             {/* Stats Box */}
//             <div className="flex items-center justify-between mt-6 bg-[#F3F5F4] rounded-2xl p-3 px-4 sm:p-4 sm:px-5 w-full">
//               <div className="flex flex-1 items-center gap-2 sm:gap-3.5 min-w-0">
//                 <FileText
//                   className="w-5 h-5 sm:w-6 sm:h-6 text-[#061A14] shrink-0"
//                   strokeWidth={1.8}
//                 />
//                 <div className="flex flex-col min-w-0">
//                   <span className="font-bold text-[15px] sm:text-[17px] text-[#061A14] leading-tight truncate">
//                     {teacher.lessons} Lessons
//                   </span>
//                   <span className="text-[12px] sm:text-[14px] text-gray-500 mt-0.5 truncate">
//                     Completed
//                   </span>
//                 </div>
//               </div>

//               <div className="w-px h-10 bg-gray-200 mx-2 sm:mx-4 shrink-0"></div>

//               <div className="flex flex-1 items-center gap-2 sm:gap-3.5 justify-center pl-1 sm:pl-2 min-w-0">
//                 <Star
//                   className="w-6 h-6 sm:w-7 sm:h-7 text-[#F28C28] fill-[#F28C28] shrink-0"
//                   strokeWidth={1}
//                 />
//                 <div className="flex flex-col min-w-0">
//                   <span className="font-bold text-[15px] sm:text-[17px] text-[#F28C28] leading-tight">
//                     {teacher.rating}
//                   </span>
//                   <span className="text-[12px] sm:text-sm text-gray-500 mt-0.5 truncate">
//                     {teacher.reviews || 120} reviews
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-7">
//               <Link to={`/teachers/${teacher.id}`} className="flex-1">
//                 <button className="w-full bg-[#0B251C] text-white py-3.5 rounded-[12px] font-medium text-[15px] hover:bg-[#071411] transition-colors shadow-sm">
//                   Book Now
//                 </button>
//               </Link>
//               <Link to={`/teachers/${teacher.id}`} className="flex-1">
//                 <button className="w-full border border-gray-900 text-[#0B251C] py-3.5 rounded-[12px] font-medium text-[15px] hover:bg-gray-50 transition-colors">
//                   View Profile
//                 </button>
//               </Link>
//             </div>
//           </MotionWrapper>
//         ))}
//       </div>

//       {/* View All Teachers Button */}
//       <MotionWrapper direction="up" delay={0.6} className="text-center mt-12">
//         <Link to="/teachers">
//           <button className="bg-[#0C211D] text-white px-8 py-3 rounded-[12px] hover:bg-[#071411] font-semibold transition">
//             View All Teachers
//           </button>
//         </Link>
//       </MotionWrapper>
//     </section>
//   );
// };

// export default FeaturedTeachers;
