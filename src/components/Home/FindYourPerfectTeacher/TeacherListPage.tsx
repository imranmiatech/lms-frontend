// pages/TeacherListPage.jsx
import { useState } from "react";
import TeacherCard from "@/components/Home/FindYourPerfectTeacher/TeacherCard";
import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function TeacherListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [priceRange, setPriceRange] = useState("");

  // Get unique subjects for filter
  const subjects = ["All Subjects", ...new Set(teachers.map((t) => t.subject))];
  const priceRanges = ["All Prices", "Under $30", "$30 - $50", "Above $50"];

  // Filter teachers
  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject =
      selectedSubject === "All Subjects" ||
      selectedSubject === "" ||
      teacher.subject === selectedSubject;

    let matchesPrice = true;
    if (priceRange === "Under $30") matchesPrice = teacher.price < 30;
    else if (priceRange === "$30 - $50")
      matchesPrice = teacher.price >= 30 && teacher.price <= 50;
    else if (priceRange === "Above $50") matchesPrice = teacher.price > 50;

    return matchesSearch && matchesSubject && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Find Your Perfect Teacher</h1>
            <p className="text-gray-500 mt-2">
              Browse our community of expert teachers across all subjects
            </p>
          </div>
          <Link to="/">
            <button className="text-green-800 hover:text-green-900 font-medium">
              ← Back to Home
            </button>
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mt-8">
          <div className="flex items-center bg-white border rounded-xl px-4 py-3 flex-1">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or subject..."
              className="w-full outline-none px-3"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="bg-white border rounded-xl px-5 py-3 outline-none"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

          <select
            className="bg-white border rounded-xl px-5 py-3 outline-none"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            {priceRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        {/* Results Count */}
        <div className="mt-6 text-gray-500">
          Found {filteredTeachers.length} teacher
          {filteredTeachers.length !== 1 ? "s" : ""}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {filteredTeachers.map((teacher) => (
            <TeacherCard
              key={teacher.id.toString()}
              teacher={{ ...teacher, id: teacher.id.toString() }}
            />
          ))}
        </div>

        {filteredTeachers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No teachers found matching your criteria.
            </p>
            <button
              className="mt-4 text-green-700 underline"
              onClick={() => {
                setSearchTerm("");
                setSelectedSubject("");
                setPriceRange("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// // pages/TeacherListPage.jsx

// import TeacherCard from "@/components/Home/FindYourPerfectTeacher/TeacherCard";
// import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";
// import { Search } from "lucide-react";

// export default function TeacherListPage() {
//   return (
//     <div className="min-h-screen bg-[#f3f4f6] p-6">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold">Find Your Perfect Teacher</h1>

//         <p className="text-gray-500 mt-2">
//           Browse our community of expert teachers across all subjects
//         </p>

//         {/* Search */}
//         <div className="flex flex-col md:flex-row gap-4 mt-8">
//           <div className="flex items-center bg-white border rounded-xl px-4 py-3 flex-1">
//             <Search size={18} className="text-gray-400" />

//             <input
//               type="text"
//               placeholder="Search by name or subject..."
//               className="w-full outline-none px-3"
//             />
//           </div>

//           <select className="bg-white border rounded-xl px-5 py-3 outline-none">
//             <option>All Subjects</option>
//           </select>

//           <select className="bg-white border rounded-xl px-5 py-3 outline-none">
//             <option>All Prices</option>
//           </select>
//         </div>

//         {/* Cards */}
//         <div className="grid lg:grid-cols-2 gap-6 mt-10">
//           {teachers.map((teacher) => (
//             <TeacherCard
//               key={teacher.id.toString()}
//               teacher={{ ...teacher, id: teacher.id.toString() }}
//             />
//           ))}
//         </div>

//         <div className="flex justify-center mt-12">
//           <button className="bg-white border px-8 py-3 rounded-xl hover:bg-gray-100">
//             Load More Teachers
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
