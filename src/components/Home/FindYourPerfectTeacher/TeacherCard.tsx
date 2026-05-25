// components/TeacherCard.jsx
import { Link } from "react-router-dom";

type Teacher = {
  id: string;
  name: string;
  image: string;
  subject: string;
  description: string;
  price: number;
  experience: string;
  rating: number;
  lessons: number;
  language: string[];
  reviews?: number;
};

type TeacherCardProps = {
  teacher: Teacher;
};

const TeacherCard = ({ teacher }: TeacherCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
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

      <p className="text-sm text-gray-600 mt-4">
        {teacher.description.slice(0, 80)}...
      </p>

      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <p>📌 {teacher.experience} experience</p>
        <p>🌍 {teacher.language.join(", ")}</p>
      </div>

      <div className="flex justify-between items-center mt-5 bg-gray-50 p-3 rounded-xl">
        <div>
          <p className="font-semibold">{teacher.lessons} Lessons</p>
          <p className="text-xs text-gray-500">Completed</p>
        </div>

        <div className="text-right">
          <p className="font-semibold text-orange-500">⭐ {teacher.rating}</p>
          <p className="text-xs text-gray-500">
            {teacher.reviews || 120} reviews
          </p>
        </div>
      </div>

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
  );
};

export default TeacherCard;

// // components/TeacherCard.jsx

// import { Star, BookOpen } from "lucide-react";
// import { Link } from "react-router-dom";

// type Teacher = {
//   id: string;
//   name: string;
//   image: string;
//   subject: string;
//   description: string;
//   price: number;
//   experience: string;
//   rating: number;
//   lessons: number;
// };

// type TeacherCardProps = {
//   teacher: Teacher;
// };

// export default function TeacherCard({ teacher }: TeacherCardProps) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:shadow-lg duration-300">
//       <div className="flex gap-4">
//         <img
//           src={teacher.image}
//           alt={teacher.name}
//           className="w-20 h-20 rounded-xl object-cover"
//         />

//         <div className="flex-1">
//           <div className="flex items-center justify-between">
//             <h2 className="font-bold text-lg">{teacher.name}</h2>

//             <div className="w-2 h-2 rounded-full bg-blue-500"></div>
//           </div>

//           <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
//             {teacher.subject}
//           </span>

//           <p className="text-sm text-gray-500 mt-2 leading-6">
//             {teacher.description.slice(0, 70)}...
//           </p>

//           <div className="flex justify-between mt-4">
//             <div>
//               <p className="text-xs text-gray-400">From</p>
//               <h2 className="font-bold text-2xl">${teacher.price}/hr</h2>
//             </div>

//             <div className="text-right">
//               <p className="text-xs text-gray-400">
//                 {teacher.experience} experience
//               </p>

//               <div className="flex items-center gap-1 justify-end mt-2">
//                 <Star size={15} className="fill-yellow-400 text-yellow-400" />
//                 <span className="font-medium">{teacher.rating}</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 mt-4 text-gray-500 text-sm">
//             <BookOpen size={16} />
//             <span>{teacher.lessons} Lessons Completed</span>
//           </div>

//           <div className="grid grid-cols-2 gap-3 mt-5">
//             <button className="bg-[#0B3B2E] text-white py-2 rounded-lg font-medium hover:opacity-90">
//               Book Now
//             </button>

//             <Link to={`/teacher/${teacher.id}`}>
//               <button className="border w-full py-2 rounded-lg font-medium hover:bg-gray-100">
//                 View Profile
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
