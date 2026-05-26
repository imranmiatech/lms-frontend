import { Link } from "react-router-dom";
import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";
import {
  GraduationCap,
  Languages,
  FileText,
  Star,
  BadgeCheck,
} from "lucide-react";

const FeaturedTeachers = () => {
  // Show only first 3 teachers as featured
  const featuredTeachers = teachers.slice(0, 3);

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Featured Teachers</h2>
        <p className="text-gray-500 mt-2">
          Explore our best teachers and book classes you want
        </p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {featuredTeachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white rounded-[32px] p-6 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300"
          >
            {/* Top Section: Image and Name/Desc */}
            <div className="flex gap-5">
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-[124px] h-[124px] rounded-2xl object-cover shrink-0"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mt-1">
                  <h3 className="font-bold text-[24px] text-[#061A14] leading-tight">
                    {teacher.name}
                  </h3>
                  <BadgeCheck
                    className="w-[20px] h-[20px] text-[#1D9BF0] fill-[#1D9BF0]"
                    stroke="white"
                    strokeWidth={2}
                  />
                </div>

                <div className="mt-2 mb-3">
                  <span className="inline-block bg-[#FDF0E1] text-[#705D4A] text-[13px] font-medium px-3 py-1 rounded-full">
                    {teacher.subject}
                  </span>
                </div>

                <p className="text-xs text-gray-600 leading-snug">
                  {teacher.description.slice(0, 85)}...
                </p>
              </div>
            </div>

            {/* Middle Section: Details and Price */}
            <div className="flex justify-between items-end mt-7 px-1">
              <div className="space-y-3.5">
                <div className="flex items-center gap-3 text-[#E68A45]">
                  <GraduationCap className="w-5 h-5" strokeWidth={2} />
                  <span className="text-xs text-gray-600">
                    {teacher.experience} experience
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[#E68A45]">
                  <Languages className="w-5 h-5" strokeWidth={2} />
                  <span className="text-xs text-gray-600">
                    {teacher.language.slice(0, 3).join(", ")}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-600 mb-1">From</p>
                <p className="text-2xl font-bold text-[#0E3128] leading-none">
                  ${teacher.price}/hr
                </p>
              </div>
            </div>

            {/* Stats Box */}
            <div className="flex items-center mt-6 bg-[#F3F5F4] rounded-2xl p-4 px-5">
              <div className="flex flex-1 items-center gap-3.5">
                <FileText
                  className="w-6 h-6 text-[#061A14]"
                  strokeWidth={1.8}
                />
                <div className="flex flex-col">
                  <span className="font-bold text-[17px] text-[#061A14] leading-tight">
                    {teacher.lessons} Lessons
                  </span>
                  <span className="text-[14px] text-gray-500 mt-0.5">
                    Completed
                  </span>
                </div>
              </div>

              <div className="w-px h-10 bg-gray-200 mx-2"></div>

              <div className="flex flex-1 items-center gap-3.5 justify-center pl-2">
                <Star
                  className="w-7 h-7 text-[#F28C28] fill-[#F28C28]"
                  strokeWidth={1}
                />
                <div className="flex flex-col">
                  <span className="font-bold text-[17px] text-[#F28C28] leading-tight">
                    {teacher.rating}
                  </span>
                  <span className="text-sm text-gray-500 mt-0.5">
                    {teacher.reviews || 120} reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-7">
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
          </div>
        ))}
      </div>

      {/* View All Teachers Button */}
      <div className="text-center mt-12">
        <Link to="/teachers">
          <button className="bg-[#0C211D] text-white px-8 py-3 rounded-[12px] hover:bg-[#071411] font-semibold transition">
            View All Teachers
          </button>
        </Link>
      </div>
    </section>
  );
};

export default FeaturedTeachers;

// import React from "react";

// const teachers = [
//   {
//     name: "David Don",
//     subject: "Mathematics",
//     price: 48,
//     rating: 4.9,
//     reviews: 112,
//     lessons: 13,
//     experience: "8 Years",
//     languages: "English, Spanish, Dutch",
//     img: "https://randomuser.me/api/portraits/men/32.jpg",
//     verified: true,
//   },
//   {
//     name: "Broad Le",
//     subject: "Physics",
//     price: 40,
//     rating: 5.0,
//     reviews: 112,
//     lessons: 40,
//     experience: "4 Years",
//     languages: "English, Spanish, German",
//     img: "https://randomuser.me/api/portraits/men/45.jpg",
//     verified: true,
//   },
//   {
//     name: "Sarah John",
//     subject: "Language",
//     price: 29,
//     rating: 4.8,
//     reviews: 112,
//     lessons: 24,
//     experience: "8 Years",
//     languages: "English, Hindi, Arabic",
//     img: "https://randomuser.me/api/portraits/women/44.jpg",
//     verified: true,
//   },
// ];

// const FeaturedTeachers = () => {
//   return (
//     <section className="bg-gray-50 py-16 px-4">
//       <div className="max-w-7xl mx-auto text-center mb-12">
//         <h2 className="text-4xl font-bold">Featured Teachers</h2>
//         <p className="text-gray-500 mt-2">
//           Explore our best teachers and book classes you want
//         </p>
//       </div>

//       <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
//         {teachers.map((t, i) => (
//           <div
//             key={i}
//             className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6"
//           >
//             {/* Top Section */}
//             <div className="flex items-center gap-4">
//               <img
//                 src={t.img}
//                 alt={t.name}
//                 className="w-16 h-16 rounded-full object-cover"
//               />

//               <div className="flex-1">
//                 <div className="flex items-center gap-2">
//                   <h3 className="font-semibold text-lg">{t.name}</h3>
//                   {t.verified && (
//                     <span className="text-blue-500 text-sm">✔</span>
//                   )}
//                 </div>
//                 <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
//                   {t.subject}
//                 </span>
//               </div>

//               <div className="text-right">
//                 <p className="text-sm text-gray-500">From</p>
//                 <p className="font-bold text-green-600">${t.price}/hr</p>
//               </div>
//             </div>

//             {/* Description */}
//             <p className="text-sm text-gray-600 mt-4">
//               Passionate about making complex concepts simple. {t.experience}{" "}
//               teaching experience.
//             </p>

//             {/* Info */}
//             <div className="mt-4 space-y-2 text-sm text-gray-600">
//               <p>📌 {t.experience} experience</p>
//               <p>🌍 {t.languages}</p>
//             </div>

//             {/* Stats */}
//             <div className="flex justify-between items-center mt-5 bg-gray-50 p-3 rounded-xl">
//               <div>
//                 <p className="font-semibold">{t.lessons} Lessons</p>
//                 <p className="text-xs text-gray-500">Completed</p>
//               </div>

//               <div className="text-right">
//                 <p className="font-semibold text-orange-500">⭐ {t.rating}</p>
//                 <p className="text-xs text-gray-500">{t.reviews} reviews</p>
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex gap-3 mt-6">
//               <button className="flex-1 bg-green-900 text-white py-2 rounded-full hover:bg-green-800">
//                 Book Now
//               </button>
//               <button className="flex-1 border border-gray-300 py-2 rounded-full hover:bg-gray-100">
//                 View Profile
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FeaturedTeachers;
