// src/pages/TeacherListPage.tsx
import { useState, useMemo, useEffect } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import {
  getUniqueSubjects,
  normalizeTeacher,
} from "@/redux/features/home/teacher/teacherHelpers";
import TeacherCard from "./TeacherCard";
import { useGetTutorsQuery } from "@/redux/features/home/teacher/tutorsApi";

export default function TeacherListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [priceRange, setPriceRange] = useState("All Prices");

  const {
    data: tutorsData,
    isLoading,
    isError,
  } = useGetTutorsQuery({ page: 1, limit: 100 });

  const subjects = tutorsData?.data
    ? getUniqueSubjects(tutorsData.data)
    : ["All Subjects"];
  const priceRanges = ["All Prices", "Under €30", "€30 - €50", "Above €50"];

  // Normalize and filter teachers
  const filteredTeachers = useMemo(() => {
    if (!tutorsData?.data) return [];

    let teachers = tutorsData.data.map(normalizeTeacher);

    // Filter by search term
    if (searchTerm) {
      teachers = teachers.filter(
        (teacher) =>
          teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teacher.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teacher.description.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Filter by subject
    if (selectedSubject !== "All Subjects") {
      teachers = teachers.filter(
        (teacher) => teacher.subject === selectedSubject,
      );
    }

    // Filter by price range
    if (priceRange !== "All Prices") {
      if (priceRange === "Under €30") {
        teachers = teachers.filter((teacher) => teacher.price < 30);
      } else if (priceRange === "€30 - €50") {
        teachers = teachers.filter(
          (teacher) => teacher.price >= 30 && teacher.price <= 50,
        );
      } else if (priceRange === "Above €50") {
        teachers = teachers.filter((teacher) => teacher.price > 50);
      }
    }

    return teachers;
  }, [tutorsData?.data, searchTerm, selectedSubject, priceRange]);

  const [visibleCount, setVisibleCount] = useState(15);

  // Reset visibleCount to 15 when search/filters change
  useEffect(() => {
    setVisibleCount(15);
  }, [searchTerm, selectedSubject, priceRange]);

  const visibleTeachers = filteredTeachers.slice(0, visibleCount);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedSubject("All Subjects");
    setPriceRange("All Prices");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f3f4f6] pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-[32px] p-6 h-[500px]">
                  <div className="w-[124px] h-[124px] bg-gray-200 rounded-2xl mx-auto"></div>
                  <div className="h-6 bg-gray-200 rounded w-32 mx-auto mt-4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f3f4f6] pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-red-600">
            Failed to load teachers. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f4f6] pt-32 pb-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <MotionWrapper
          direction="up"
          delay={0.1}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-[#121417] text-[48px] font-medium leading-[130%] tracking-tight leading-tight">Find Your Perfect Teacher</h1>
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
                placeholder="Search by name, subject, or description..."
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
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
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
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            {/* Clear Filters Button */}
            {(searchTerm ||
              selectedSubject !== "All Subjects" ||
              priceRange !== "All Prices") && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-gray-500 hover:text-gray-700 transition-colors shrink-0 cursor-pointer"
              >
                <X size={18} />
                <span className="text-sm">Clear</span>
              </button>
            )}
          </div>
        </MotionWrapper>

        {/* Results Count */}
        <MotionWrapper
          direction="up"
          delay={0.3}
          className="mt-6 text-gray-500"
        >
          Found {filteredTeachers.length} teacher
          {filteredTeachers.length !== 1 ? "s" : ""}
        </MotionWrapper>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {visibleTeachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              layout
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <TeacherCard teacher={teacher} />
            </motion.div>
          ))}
        </div>

        {visibleCount < filteredTeachers.length && (
          <div className="flex justify-center mt-12 pb-6">
            <motion.button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="px-8 py-3.5 bg-[#133E2B] hover:bg-[#0d2e20] text-white font-bold text-[15px] rounded-xl tracking-tight shadow-md hover:shadow-emerald-950/20 cursor-pointer text-center"
            >
              View More Teachers ({filteredTeachers.length - visibleCount} remaining)
            </motion.button>
          </div>
        )}

        {filteredTeachers.length === 0 && (
          <MotionWrapper
            direction="up"
            delay={0.2}
            className="text-center py-12"
          >
            <p className="text-gray-500 text-lg">
              No teachers found matching your criteria.
            </p>
            <button
              className="mt-4 text-green-700 underline cursor-pointer"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </MotionWrapper>
        )}
      </div>
    </div>
  );
}
