// pages/TeacherListPage.jsx
import { useState } from "react";
import TeacherCard from "@/components/Home/FindYourPerfectTeacher/TeacherCard";
import { teachers } from "@/components/Home/FindYourPerfectTeacher/teachers";
import { Search } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";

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
    <div className="min-h-screen bg-[#f3f4f6] pt-32 pb-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <MotionWrapper direction="up" delay={0.1} className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Find Your Perfect Teacher</h1>
            <p className="text-gray-500 mt-2">
              Browse our community of expert teachers across all subjects
            </p>
          </div>
        </MotionWrapper>

        {/* Search and Filters */}
        <MotionWrapper direction="up" delay={0.2}>
          <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-4 flex flex-col md:flex-row items-center gap-4 mt-8 shadow-sm">
            {/* Search Input */}
            <div className="flex items-center border border-[#E2E8F0] rounded-[8px] px-4 py-3 flex-1 w-full bg-white transition-colors focus-within:border-gray-400">
              <Search size={20} className="text-[#133E2B]" />
              <input
                type="text"
                placeholder="Search by name or subject..."
                className="w-full outline-none px-3 text-[15px] text-gray-700 placeholder:text-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Subjects Dropdown */}
            <div className="w-full md:w-auto relative">
              <select
                className="w-full md:w-[220px] bg-white border border-[#E2E8F0] rounded-[8px] px-4 py-3 text-[15px] text-[#4B5563] outline-none appearance-none cursor-pointer focus:border-gray-400"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Price Dropdown */}
            <div className="w-full md:w-auto relative">
              <select
                className="w-full md:w-[160px] bg-white border border-[#E2E8F0] rounded-[8px] px-4 py-3 text-[15px] text-[#4B5563] outline-none appearance-none cursor-pointer focus:border-gray-400"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                {priceRanges.map((range) => (
                  <option key={range} value={range}>
                    {range === "All Prices" ? "All Price" : range}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </MotionWrapper>

        {/* Results Count */}
        <MotionWrapper direction="up" delay={0.3} className="mt-6 text-gray-500">
          Found {filteredTeachers.length} teacher
          {filteredTeachers.length !== 1 ? "s" : ""}
        </MotionWrapper>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {filteredTeachers.map((teacher, index) => (
            <MotionWrapper
              key={teacher.id.toString()}
              direction="up"
              delay={0.2 + (index % 10) * 0.1} // Cap delay to avoid excessive wait for many items
              className="h-full"
            >
              <TeacherCard
                teacher={{ ...teacher, id: teacher.id.toString() }}
              />
            </MotionWrapper>
          ))}
        </div>

        {filteredTeachers.length === 0 && (
          <MotionWrapper direction="up" delay={0.2} className="text-center py-12">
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
          </MotionWrapper>
        )}
      </div>
    </div>
  );
}
