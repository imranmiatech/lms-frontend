// components/FeaturedTeachers.jsx
import { Link } from "react-router-dom";
import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";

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

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {featuredTeachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6"
          >
            {/* Top Section */}
            <div className="flex items-center gap-4">
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-16 h-16 rounded-full object-cover"
              />

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{teacher.name}</h3>
                  <span className="text-blue-500 text-sm">✔</span>
                </div>
                <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                  {teacher.subject}
                </span>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-500">From</p>
                <p className="font-bold text-green-600">${teacher.price}/hr</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mt-4">
              {teacher.description.slice(0, 80)}...
            </p>

            {/* Info */}
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>📌 {teacher.experience} experience</p>
              <p>🌍 {teacher.language.join(", ")}</p>
            </div>

            {/* Stats */}
            <div className="flex justify-between items-center mt-5 bg-gray-50 p-3 rounded-xl">
              <div>
                <p className="font-semibold">{teacher.lessons} Lessons</p>
                <p className="text-xs text-gray-500">Completed</p>
              </div>

              <div className="text-right">
                <p className="font-semibold text-orange-500">
                  ⭐ {teacher.rating}
                </p>
                <p className="text-xs text-gray-500">
                  {teacher.reviews || 120} reviews
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <Link to={`/teachers/${teacher.id}`} className="flex-1">
                <button className="w-full bg-green-900 text-white py-2 rounded-full hover:bg-green-800">
                  Book Now
                </button>
              </Link>
              <Link to={`/teachers/${teacher.id}`} className="flex-1">
                <button className="w-full border border-gray-300 py-2 rounded-full hover:bg-gray-100">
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
          <button className="bg-green-900 text-white px-8 py-3 rounded-full hover:bg-green-800 transition">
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
