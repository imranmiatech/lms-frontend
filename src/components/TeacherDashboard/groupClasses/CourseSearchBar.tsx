import { Search, ChevronDown } from "lucide-react";

interface CourseSearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function CourseSearchBar({
  search,
  onSearchChange,
}: CourseSearchBarProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3">
      <Search size={18} className="text-gray-400 shrink-0" />
      <input
        type="text"
        placeholder="Search by name or subject..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1 text-[14px] text-gray-700 outline-none placeholder-gray-400"
      />
      <div className="flex items-center cursor-pointer gap-2 border border-gray-200 rounded-2xl px-4 py-2 text-[14px] text-gray-700 whitespace-nowrap">
        All Status <ChevronDown size={16} className="text-gray-500" />
      </div>
    </div>
  );
}
