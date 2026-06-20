import React, { useState } from "react";
import { Edit2, Eye, EyeOff, Loader2 } from "lucide-react";
import Swal from "sweetalert2";
import { useChangePasswordMutation } from "@/redux/features/admin/adminSetting/adminSettingApi";

const SecuritySettings: React.FC = () => {
  const [changePassword, { isLoading: isSaving }] = useChangePasswordMutation();
  const [isEditing, setIsEditing] = useState(false);

  // States to toggle visibility for each password input field
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Password values (initialized as empty for security)
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!formData.currentPassword) {
      Swal.fire({
        title: "Validation Error",
        text: "Please enter your current password.",
        icon: "warning",
        confirmButtonColor: "#D92D20",
      });
      return;
    }

    if (!formData.newPassword) {
      Swal.fire({
        title: "Validation Error",
        text: "Please enter a new password.",
        icon: "warning",
        confirmButtonColor: "#D92D20",
      });
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      Swal.fire({
        title: "Validation Error",
        text: "New passwords do not match. Please verify again.",
        icon: "warning",
        confirmButtonColor: "#D92D20",
      });
      return;
    }

    try {
      await changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      }).unwrap();

      setIsEditing(false);
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      Swal.fire({
        title: "Password Updated!",
        text: "Your security settings have been saved successfully.",
        icon: "success",
        confirmButtonColor: "#052318",
        customClass: {
          popup: "rounded-2xl font-sans",
          title: "font-sans text-xl font-bold text-gray-900",
          htmlContainer: "font-sans text-sm text-gray-500",
          confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
        },
      });
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err?.data?.message || "Failed to change password. Please check your current password.",
        icon: "error",
        confirmButtonColor: "#D92D20",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Security Settings Panel */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        {/* Header Row */}
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-gray-900 font-sans">
            Security Settings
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

        {/* Change Password Sub-heading */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 font-sans">
            Change Password
          </h3>
        </div>

        {/* Password Form Grid */}
        <div className="space-y-5">
          {/* Current Password Field */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                name="currentPassword"
                value={formData.currentPassword}
                placeholder="Enter current password"
                disabled={!isEditing}
                onChange={handleChange}
                className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl pl-4 pr-11 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* New Password & Confirm Password Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* New Password */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  placeholder="Enter new password"
                  disabled={!isEditing}
                  onChange={handleChange}
                  className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl pl-4 pr-11 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  placeholder="Confirm new password"
                  disabled={!isEditing}
                  onChange={handleChange}
                  className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl pl-4 pr-11 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          disabled={!isEditing || isSaving}
          className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm flex items-center gap-2"
        >
          {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
          Save changes
        </button>
      </div>
    </div>
  );
};

export default SecuritySettings;