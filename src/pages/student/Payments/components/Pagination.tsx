interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  totalItems?: number;
  itemsPerPage?: number;
}

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  totalItems = 0,
  itemsPerPage = 10,
}: PaginationProps) {
  const startItem = Math.min((currentPage - 1) * itemsPerPage + 1, totalItems);
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const handlePrev = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages && onPageChange) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalItems === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-4 w-full">
      <div className="text-[14px] text-[#4B5563]">
        Showing {startItem} to {endItem} of {totalItems} entries
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-[14px] text-[#4B5563] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          Previous
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange?.(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-md text-[14px] transition-colors cursor-pointer ${
                page === currentPage
                  ? "bg-[#3B82F6] text-white border border-[#3B82F6]"
                  : "border border-gray-300 text-[#4B5563] hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button 
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-[14px] text-[#4B5563] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
}
