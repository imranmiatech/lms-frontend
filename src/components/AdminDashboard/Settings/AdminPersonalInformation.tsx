import React, { useState } from "react";
import { Edit2 } from "lucide-react";
import Swal from "sweetalert2";

const AdminPersonalInformation: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "Istiak",
    lastName: "Turjo",
    email: "ia.turjo18@gmial.com",
    phone: "+880 1777 327 280",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    Swal.fire({
      title: "Success!",
      text: "Personal information has been updated successfully.",
      icon: "success",
      confirmButtonColor: "#052318",
      customClass: {
        popup: "rounded-2xl font-sans",
        title: "font-sans text-xl font-bold text-gray-900",
        htmlContainer: "font-sans text-sm text-gray-500",
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2"
      }
    });
  };

  const handleUploadPhoto = () => {
    Swal.fire({
      title: "Upload Photo",
      text: "Upload a new admin profile picture.",
      input: "file",
      inputAttributes: {
        accept: "image/*",
        "aria-label": "Upload your profile picture"
      },
      showCancelButton: true,
      confirmButtonText: "Upload",
      confirmButtonColor: "#052318",
      cancelButtonColor: "#4B5563",
      customClass: {
        popup: "rounded-2xl font-sans",
        title: "font-sans text-xl font-bold text-gray-900",
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
        cancelButton: "rounded-lg font-semibold text-sm px-4 py-2"
      }
    }).then((result) => {
      if (result.value) {
        const file = result.value as File;
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            setFormData((prev) => ({ ...prev, avatar: e.target!.result as string }));
            Swal.fire({
              title: "Uploaded!",
              text: "Your profile picture has been updated.",
              icon: "success",
              confirmButtonColor: "#052318",
            });
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Admin Profile Row Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={formData.avatar}
            alt="Admin Profile"
            className="w-14 h-14 rounded-full object-cover border border-gray-100 shadow-sm"
          />
          <div className="flex flex-col">
            <span className="font-bold text-gray-900 text-[15.5px] font-sans">
              John Doe
            </span>
            <span className="text-xs text-gray-500 font-sans mt-0.5">
              Admin
            </span>
          </div>
        </div>

        <button
          onClick={handleUploadPhoto}
          className="text-[#052318] underline font-bold text-[14.5px] font-sans hover:text-[#0b3827] cursor-pointer"
        >
          Upload Photo
        </button>
      </div>

      {/* Basic Information Section Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        
        {/* Card Header with Edit Icon */}
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-gray-900 font-sans">
            Basic information
          </h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              isEditing
                ? "bg-orange-50 border-orange-200 text-[#E27E36]"
                : "border-gray-200 text-[#E27E36] hover:bg-gray-50"
            }`}
            title={isEditing ? "Disable Editing" : "Enable Editing"}
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>

        {/* Form Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* First Name */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              E-mail
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Phone
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
            />
          </div>

        </div>

      </div>

      {/* Action Save button at bottom right */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          disabled={!isEditing}
          className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm"
        >
          Save changes
        </button>
      </div>

    </div>
  );
};

export default AdminPersonalInformation;