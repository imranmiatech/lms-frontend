import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Check, X } from "lucide-react";
import { SubjectFilter, SortOption } from "./types";
import { motion, AnimatePresence } from "framer-motion";

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedSubject: SubjectFilter;
  onSubjectChange: (subject: SubjectFilter) => void;
  selectedSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export default function FilterBar({
  searchTerm,
  onSearchChange,
  selectedSubject,
  onSubjectChange,
  selectedSort,
  onSortChange,
}: FilterBarProps) {
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const subjectRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close menus on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        subjectRef.current &&
        !subjectRef.current.contains(event.target as Node)
      ) {
        setSubjectOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const subjectOptions: { value: SubjectFilter; label: string }[] = [
    { value: "All", label: "All Subjects" },
    { value: "Programming", label: "Programming" },
    { value: "Languages", label: "Languages" },
    { value: "Mathematics", label: "Mathematics" },
    { value: "Music", label: "Music" },
    { value: "Science", label: "Science" },
    { value: "Business", label: "Business" },
    { value: "Design", label: "Design" },
    { value: "Writing", label: "Writing" },
  ];

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "starting-soon", label: "Starting Soon" },
    { value: "this-week", label: "This Week" },
    { value: "this-month", label: "This Month" },
    { value: "all-upcoming", label: "All Upcoming" },
  ];

  const currentSubjectLabel =
    subjectOptions.find((o) => o.value === selectedSubject)?.label || "All Subjects";
  const currentSortLabel =
    sortOptions.find((o) => o.value === selectedSort)?.label || "Starting soon";

  return (
    <div className="p-[20px] |   w-full bg-white border border-[#C6CAD1] rounded-[16px] p-4 md:p-5 shadow-sm shadow-neutral-100 flex flex-col md:flex-row items-center gap-4">
      {/* Search Bar Input */}
      <div className="relative w-full md:flex-1 h-11">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
          <Search className="w-5 h-5" />
        </span>
        <input
          id="search-input"
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by subject..."
          className="w-full h-full pl-12 pr-10 text-neutral-800 bg-white placeholder-neutral-400 text-[15px] font-medium border border-neutral-200 rounded-[10px] transition focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950/20"
        />
        {searchTerm && (
          <button
            id="clear-search"
            onClick={() => onSearchChange("")}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Rows & Custom Select Dropdowns */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        {/* Subject Filter Component */}
        <div ref={subjectRef} className="relative w-full sm:w-[170px] h-11">
          <button
            id="subject-dropdown-btn"
            onClick={() => {
              setSubjectOpen(!subjectOpen);
              setSortOpen(false);
            }}
            className="flex items-center justify-between w-full h-full px-4 rounded-[12px] bg-white border border-neutral-200 cursor-pointer hover:border-neutral-300 hover:bg-neutral-50 transition text-sm font-semibold text-neutral-800"
          >
            <span className="truncate">{currentSubjectLabel}</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
                subjectOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {subjectOpen && (
              <motion.div
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 7 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 left-0 mt-2 bg-white rounded-[10px] border border-[#B6BDC4] shadow-lg z-50 overflow-hidden py-1"
              >
                {subjectOptions.map((option) => (
                  <button
                    key={option.value}
                    id={`subject-opt-${option.value.toLowerCase()}`}
                    onClick={() => {
                      onSubjectChange(option.value);
                      setSubjectOpen(false);
                    }}
                    className="flex items-center justify-between w-full px-4 py-2.5 text-left text-sm text-neutral-700 hover:bg-neutral-50 cursor-pointer font-medium"
                  >
                    <span>{option.label}</span>
                    {selectedSubject === option.value && (
                      <Check className="w-4 h-4 text-neutral-950" />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sort dropdown configuration */}
        <div ref={sortRef} className="relative w-full sm:w-[170px] h-11">
          <button
            id="sort-dropdown-btn"
            onClick={() => {
              setSortOpen(!sortOpen);
              setSubjectOpen(false);
            }}
            className="flex items-center justify-between w-full h-full px-4 rounded-[10px] border border-[#B6BDC4] bg-white border border-neutral-200 cursor-pointer hover:border-neutral-300 hover:bg-neutral-50 transition text-sm font-semibold text-neutral-800"
          >
            <span className="truncate">{currentSortLabel}</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
                sortOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 7 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 left-0 mt-2 bg-white border border-neutral-200 rounded-xl shadow-lg z-50 overflow-hidden py-1"
              >
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    id={`sort-opt-${option.value}`}
                    onClick={() => {
                      onSortChange(option.value);
                      setSortOpen(false);
                    }}
                    className="flex items-center justify-between w-full px-4 py-2.5 text-left text-sm text-neutral-700 hover:bg-neutral-50 cursor-pointer font-medium"
                  >
                    <span>{option.label}</span>
                    {selectedSort === option.value && (
                      <Check className="w-4 h-4 text-neutral-950" />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
