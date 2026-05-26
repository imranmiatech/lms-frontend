import { useState } from "react";
import { Eye, Trash2, Plus, FileText } from "lucide-react";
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
];

export default function ResourcesTab() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* Resources Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-4">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_120px_160px_100px] bg-gray-50 border-b border-gray-200 px-6 py-3">
          <span className="text-[13px] font-medium text-gray-500">
            Resources name
          </span>
          <span className="text-[13px] font-medium text-gray-500">Size</span>
          <span className="text-[13px] font-medium text-gray-500">
            Downloads / Click
          </span>
          <span className="text-[13px] font-medium text-gray-500">Action</span>
        </div>

        {/* Table Rows */}
        {RESOURCES.map((resource, index) => (
          <div
            key={resource.id}
            className={`grid grid-cols-[1fr_120px_160px_100px] items-center px-6 py-4 ${
              index !== RESOURCES.length - 1 ? "border-b border-gray-100" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText size={18} className="text-blue-400 shrink-0" />
              <span className="text-[14px] text-gray-800">{resource.name}</span>
            </div>
            <span className="text-[14px] text-gray-600">{resource.size}</span>
            <span className="text-[14px] text-gray-600">
              {resource.downloads}
            </span>
            <div className="flex items-center gap-3">
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <Eye size={18} />
              </button>
              <button className="text-[#EF4444] hover:text-red-600 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Resources Button */}
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 bg-[#F97316] text-white px-5 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-orange-600 transition-colors"
      >
        Add resources <Plus size={16} />
      </button>

      {/* Upload Modal */}
      {showModal && <UploadResourceModal onClose={() => setShowModal(false)} />}
    </>
  );
}
