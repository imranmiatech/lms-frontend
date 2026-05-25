interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
}

export default function Pagination({
  currentPage = 1,
  totalPages = 3,
}: PaginationProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-4 w-full">
      <div className="text-[14px] text-[#4B5563]">
        Showing 1 to 6 of 9 users
      </div>

      <div className="flex items-center gap-2">
        <button className="px-3 py-1.5 border border-gray-300 rounded-md text-[14px] text-[#4B5563] hover:bg-gray-50 transition-colors">
          Previous
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`w-8 h-8 flex items-center justify-center rounded-md text-[14px] transition-colors ${
                page === currentPage
                  ? "bg-[#3B82F6] text-white border border-[#3B82F6]"
                  : "border border-gray-300 text-[#4B5563] hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button className="px-3 py-1.5 border border-gray-300 rounded-md text-[14px] text-[#4B5563] hover:bg-gray-50 transition-colors">
          Next
        </button>
      </div>
    </div>
  );
}
