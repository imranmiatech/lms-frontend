import React, { useState } from "react";
import { Upload, X, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAddClassResourceMutation } from "../../../redux/features/TeacherDashApi/GroupClass/classApi";
import toast from "react-hot-toast";

interface UploadResourceModalProps {
  courseId: string;
  onClose: () => void;
}

export default function UploadResourceModal({
  courseId,
  onClose,
}: UploadResourceModalProps) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const [addResource, { isLoading }] = useAddClassResourceMutation();

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.type === "application/pdf") {
      setFile(dropped);
    } else {
      toast.error("Please upload a PDF file.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleConfirm = async () => {
    if (!file) {
      toast.error("Please select a file first!");
      return;
    }

    // Note: Real file upload would require a separate file-upload endpoint
    // to get a URL back. Here we pass the file name as the URL placeholder.
    // Replace `url` with the actual uploaded file URL from your storage service.
    const fileSizeKB = file.size / 1024;
    const sizeLabel =
      fileSizeKB >= 1024
        ? `${(fileSizeKB / 1024).toFixed(1)} MB`
        : `${fileSizeKB.toFixed(0)} KB`;

    try {
      await addResource({
        courseId,
        payload: {
          name: file.name,
          url: URL.createObjectURL(file), // Replace with real storage URL
          size: sizeLabel,
        },
      }).unwrap();
      setIsSuccess(true);
    } catch {
      toast.error("Upload failed. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-[440px] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="upload-view"
              exit={{ x: -20, opacity: 0 }}
              className="p-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-50">
                <h2 className="text-[18px] font-bold text-gray-900 italic">
                  Upload Resources
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5">
                <p className="text-[13px] font-semibold text-gray-600 mb-3">
                  Select PDF File
                </p>
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl py-12 px-6 cursor-pointer transition-all ${
                    dragging
                      ? "border-[#1A3C34] bg-[#f0f7f4]"
                      : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <div
                    className={`p-3 rounded-full mb-3 ${
                      file
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Upload size={24} />
                  </div>

                  {file ? (
                    <div className="text-center">
                      <p className="text-[14px] font-bold text-[#1A3C34] truncate max-w-[250px]">
                        {file.name}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <>
                      <p className="text-[13px] font-medium text-gray-700">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-[12px] text-gray-400 mt-1">
                        Only PDF files up to 100MB
                      </p>
                    </>
                  )}
                </label>
              </div>

              <div className="flex items-center gap-3 mt-8">
                <button
                  onClick={onClose}
                  className="flex-1 cursor-pointer border border-gray-200 text-gray-600 py-3 rounded-xl text-[14px] font-bold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={!file || isLoading}
                  className={`flex-1 cursor-pointer py-3 rounded-xl text-[14px] font-bold text-white transition-all shadow-lg ${
                    file && !isLoading
                      ? "bg-[#1A3C34] hover:bg-[#14302a] shadow-emerald-900/10"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  {isLoading ? "Uploading..." : "Confirm upload"}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success-view"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-10 text-center"
            >
              <div className="mx-auto w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 10,
                    delay: 0.2,
                  }}
                >
                  <CheckCircle size={48} />
                </motion.div>
              </div>
              <h2 className="text-[22px] font-bold text-gray-900 mb-2">
                Upload Successful!
              </h2>
              <p className="text-gray-500 text-[14px] mb-8">
                Your resource{" "}
                <span className="font-bold text-gray-800">"{file?.name}"</span>{" "}
                has been added successfully.
              </p>
              <button
                onClick={onClose}
                className="w-full bg-[#1A3C34] text-white py-3.5 rounded-xl text-[15px] font-bold hover:bg-[#14302a] transition-all cursor-pointer shadow-xl shadow-emerald-900/10 active:scale-95"
              >
                Done
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
