import { useState } from "react";
import {
  Eye,
  Trash2,
  Plus,
  FileText,
  ChevronLeft,
  ChevronRight,
  X,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  useGetClassResourcesQuery,
  useDeleteClassResourceMutation,
} from "../../../../redux/features/TeacherDashApi/GroupClass/classApi";
import type { Resource } from "../../../../redux/features/TeacherDashApi/GroupClass/classTypes";
import UploadResourceModal from "../UploadResourceModal";
import toast from "react-hot-toast";

interface ResourcesTabProps {
  courseId: string;
}

export default function ResourcesTab({ courseId }: ResourcesTabProps) {
  const { data, isLoading, isError } = useGetClassResourcesQuery(courseId);
  const [deleteResource] = useDeleteClassResourceMutation();

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [viewingResource, setViewingResource] = useState<Resource | null>(null);
  const [deletingResourceId, setDeletingResourceId] = useState<string | null>(
    null,
  );
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;
  const resources: Resource[] = data?.data ?? [];
  const totalPages = Math.ceil(resources.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentResources = resources.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const confirmDelete = async () => {
    if (deletingResourceId === null) return;
    try {
      await deleteResource({
        courseId,
        resourceId: deletingResourceId,
      }).unwrap();
      toast.success("Resource deleted successfully");
      if (currentResources.length === 1 && currentPage > 1) {
        setCurrentPage((p) => p - 1);
      }
    } catch {
      toast.error("Failed to delete resource");
    } finally {
      setDeletingResourceId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <Loader2 size={24} className="animate-spin mr-2" />
        <span className="text-sm">Loading resources...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-16 text-red-400 text-sm">
        Failed to load resources. Please try again.
      </div>
    );
  }

  return (
    <div className="w-full relative">
      {/* Table */}
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-[#E3E3E4]">
        <table className="min-w-[800px] w-full text-sm border-collapse">
          <thead className="border-b border-[#DBE0E5] bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Resource Name
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Size
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Downloads / Click
              </th>
              <th className="px-6 py-4 text-right text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentResources.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-16 text-gray-400 text-sm italic"
                >
                  No resources found.
                </td>
              </tr>
            )}
            {currentResources.map((resource) => (
              <tr
                key={resource.resourceId}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-blue-400 shrink-0" />
                    <span className="text-[14px] text-gray-800 font-medium">
                      {resource.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-[14px] text-gray-600">
                  {resource.size || "N/A"}
                </td>
                <td className="px-6 py-4 text-[14px] text-gray-600">
                  {resource.downloads}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      onClick={() => setViewingResource(resource)}
                      className="text-gray-400 hover:text-blue-500 transition-colors p-1.5 rounded-md hover:bg-blue-50 cursor-pointer"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => setDeletingResourceId(resource.resourceId)}
                      className="text-[#EF4444] hover:text-red-600 transition-colors p-1.5 rounded-md hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4 px-1">
        <button
          onClick={() => setShowUploadModal(true)}
          className="order-2 sm:order-1 flex items-center gap-2 bg-[#F97316] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[14px] font-semibold hover:bg-orange-600 transition-all active:scale-95 shadow-sm cursor-pointer"
        >
          Add resources <Plus size={16} />
        </button>

        {totalPages > 1 && (
          <div className="order-1 sm:order-2 flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 border border-gray-200 rounded-lg text-gray-600 disabled:opacity-40 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-9 h-9 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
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
              className="p-2 border border-gray-200 rounded-lg text-gray-600 disabled:opacity-40 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* View Resource Modal */}
      {viewingResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setViewingResource(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
            <button
              onClick={() => setViewingResource(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-blue-50 text-blue-500 mb-4">
                <FileText size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Resource Details
              </h3>
              <div className="mt-4 space-y-3 text-left bg-gray-50 p-4 rounded-xl">
                <div>
                  <p className="text-[11px] uppercase text-gray-400 font-bold">
                    File Name
                  </p>
                  <p className="text-sm font-medium text-gray-800">
                    {viewingResource.name}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase text-gray-400 font-bold">
                    URL
                  </p>
                  <a
                    href={viewingResource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-500 hover:underline break-all"
                  >
                    {viewingResource.url}
                  </a>
                </div>
                <div className="flex justify-between">
                  <div>
                    <p className="text-[11px] uppercase text-gray-400 font-bold">
                      Size
                    </p>
                    <p className="text-sm font-medium text-gray-800">
                      {viewingResource.size || "N/A"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase text-gray-400 font-bold">
                      Downloads
                    </p>
                    <p className="text-sm font-medium text-gray-800">
                      {viewingResource.downloads} times
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setViewingResource(null)}
                className="mt-6 w-full py-2.5 bg-gray-900 text-white rounded-xl font-medium cursor-pointer hover:bg-black transition-all"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingResourceId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setDeletingResourceId(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-xs text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 text-red-600 mb-4">
              <AlertCircle size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Are you sure?</h3>
            <p className="text-gray-500 text-sm mt-2">
              This action cannot be undone. This resource will be permanently
              deleted.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeletingResourceId(null)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-gray-600 font-medium cursor-pointer hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl font-medium cursor-pointer hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showUploadModal && (
        <UploadResourceModal
          courseId={courseId}
          onClose={() => setShowUploadModal(false)}
        />
      )}
    </div>
  );
}
