import { useState } from "react";
import {
  Eye,
  Trash2,
  Plus,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import UploadResourceModal from "../UploadResourceModal";

interface Resource {
  id: number;
  name: string;
  size: string;
  downloads: number;
}

const RESOURCES: Resource[] = [
  { id: 1, name: "Advanced_techniques.pdf", size: "18 Mb", downloads: 177 },
  { id: 2, name: "Html_echniques.pdf", size: "N/A", downloads: 492 },
  { id: 3, name: "Python_cheat_Sheet.pdf", size: "19 Kb", downloads: 540 },
  { id: 4, name: "CSS_echniques.pdf", size: "25 Mb", downloads: 883 },
  { id: 5, name: "JS_Basics.pdf", size: "12 Mb", downloads: 320 },
  { id: 6, name: "React_Hooks.pdf", size: "5 Mb", downloads: 150 },
];

export default function ResourcesTab() {
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Pagination Logic
  const totalPages = Math.ceil(RESOURCES.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentResources = RESOURCES.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="w-full">
      {/* Table Wrapper with Scrollbar */}
      <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
        <div className="xl:col-span-4 w-full">
          <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-[#E3E3E4]">
            <table className="min-w-[800px] w-full text-sm border-collapse">
              <thead className="border-b border-[#DBE0E5] bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-[11px] sm:text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                    Resources name
                  </th>
                  <th className="px-6 py-4 text-left text-[11px] sm:text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                    Size
                  </th>
                  <th className="px-6 py-4 text-left text-[11px] sm:text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                    Downloads / Click
                  </th>
                  <th className="px-6 py-4 text-right text-[11px] sm:text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentResources.map((resource) => (
                  <tr
                    key={resource.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <FileText
                          size={18}
                          className="text-blue-400 shrink-0"
                        />
                        <span className="text-[12px] sm:text-[14px] text-gray-800 font-medium">
                          {resource.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[12px] sm:text-[14px] text-gray-600">
                      {resource.size}
                    </td>
                    <td className="px-6 py-4 text-[12px] sm:text-[14px] text-gray-600">
                      {resource.downloads}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100">
                          <Eye size={18} />
                        </button>
                        <button className="text-[#EF4444] hover:text-red-600 transition-colors p-1 rounded-md hover:bg-red-50">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer: Pagination & Add Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4 px-1">
        {/* Add Button */}
        <button
          onClick={() => setShowModal(true)}
          className="order-2 cursor-pointer sm:order-1 flex items-center gap-2 bg-[#F97316] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[12px] sm:text-[14px] font-semibold hover:bg-orange-600 transition-all active:scale-95 shadow-sm"
        >
          Add resources <Plus size={16} />
        </button>

        {/* Pagination Logic (Only if more than 1 page) */}
        {totalPages > 1 && (
          <div className="order-1 sm:order-2 flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 sm:p-2 border border-gray-200 rounded-lg text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-[11px] sm:text-[13px] font-medium transition-colors ${
                  currentPage === page
                    ? "bg-[#1A3C34] text-white"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 sm:p-2 sm:text-left border border-gray-200 rounded-lg text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              <ChevronRight size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showModal && <UploadResourceModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
