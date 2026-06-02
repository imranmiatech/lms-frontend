import { useState } from "react";
import { Upload, X } from "lucide-react";

interface UploadResourceModalProps {
  onClose: () => void;
}

export default function UploadResourceModal({
  onClose,
}: UploadResourceModalProps) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-[480px] mx-4 p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <h2 className="text-[18px] font-bold text-gray-900">
            Upload Resources
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Upload Area */}
        <div className="mt-5">
          <p className="text-[13px] font-medium text-gray-700 mb-3">
            Upload File
          </p>
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl py-10 px-6 cursor-pointer transition-colors ${
              dragging
                ? "border-[#1A3C34] bg-[#f0f7f4]"
                : "border-gray-300 bg-gray-50 hover:bg-gray-100"
            }`}
          >
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
            />
            <Upload size={28} className="text-gray-400 mb-3" />
            {file ? (
              <p className="text-[13px] font-semibold text-[#1A3C34]">
                {file.name}
              </p>
            ) : (
              <>
                <p className="text-[13px] text-gray-500">
                  Click to upload or drag and drop
                </p>
                <p className="text-[12px] text-gray-400 mt-1">
                  Only PDF file up to 100MB
                </p>
              </>
            )}
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 cursor-pointer border border-gray-300 text-gray-700 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button className="flex-1 cursor-pointer bg-[#1A3C34] text-white py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#14302a] transition-colors">
            Confirm upload
          </button>
        </div>
      </div>
    </div>
  );
}
