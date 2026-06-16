import { useState } from "react";
import { toast } from "sonner";
import { useChangePasswordMutation } from "@/redux/features/studentDashboard/settings/settingsApi";
import { Eye, EyeOff } from "lucide-react";

export default function Security() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleSave = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long.");
      return;
    }

    try {
      const res = await changePassword({ currentPassword, newPassword }).unwrap();
      toast.success(res.message || "Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      toast.error(err?.data?.message || err?.error || "Failed to change password.");
    }
  };

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] mb-6 sm:mb-8">
        Security
      </h2>

      <div className="flex flex-col gap-5 sm:gap-6 mb-8">
        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            Current Password
          </label>
          <div className="relative">
            <input
              type={showCurrentPassword ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="***********"
              className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors tracking-widest pr-12"
            />
            <button
              type="button"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            New Password
          </label>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="***********"
              className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors tracking-widest pr-12"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            Confirm New Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="***********"
              className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors tracking-widest pr-12"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
      </div>

      <button 
        onClick={handleSave}
        disabled={isLoading}
        className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0E3128] hover:bg-[#0a241d] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Saving..." : "Save changes"}
      </button>
    </div>
  );
}
