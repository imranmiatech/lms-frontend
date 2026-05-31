import { Link } from "react-router-dom";
import {
  GraduationCap,
  Languages,
  FileText,
  Star,
  BadgeCheck,
} from "lucide-react";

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
    <div className="bg-white rounded-[32px] p-4 sm:p-6 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 h-full flex flex-col">
      {/* Top Section: Image and Name/Desc */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5">
        <img
          src={teacher.image}
          alt={teacher.name}
          className="w-[120px] h-[120px] sm:w-[124px] sm:h-[124px] rounded-2xl object-cover shrink-0"
        />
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

          <p className="text-xs text-gray-600 leading-snug">
            {teacher.description.slice(0, 85)}...
          </p>
        </div>
      </div>

      <div className="flex-grow"></div>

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
              {teacher.language.slice(0, 3).join(", ")}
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
        <div className="w-[1px] h-10 bg-gray-300 mx-2 sm:mx-4 shrink-0"></div>
        <div className="flex flex-col items-end pr-1 min-w-0">
          <div className="flex items-center gap-1.5 justify-end">
            <Star className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] fill-[#F59E0B] text-[#F59E0B] shrink-0" />
            <span className="font-bold text-[15px] sm:text-[17px] text-[#F59E0B] leading-tight">
              {teacher.rating}
            </span>
          </div>
          <span className="text-[12px] sm:text-[14px] text-gray-500 mt-0.5 truncate">
            ({teacher.reviews || 120} reviews)
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
        <Link to={`/teachers/${teacher.id}`} className="flex-1">
          <button className="w-full bg-[#0E3128] text-white py-3.5 rounded-full font-medium hover:bg-[#0a231d] transition-colors">
            Book Now
          </button>
        </Link>
        <Link to={`/teachers/${teacher.id}`} className="flex-1">
          <button className="w-full bg-[#F3F5F4] text-[#0E3128] py-3.5 rounded-full font-medium hover:bg-[#e8ebea] transition-colors">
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
