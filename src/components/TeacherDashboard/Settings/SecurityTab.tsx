// components/TeacherDashboard/Settings/SecurityTab.tsx

import { useState } from "react";
import {
  useChangePasswordMutation,
  useDeleteAccountMutation,
} from "@/redux/features/settings/settingsApi";
import { useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function SecurityTab() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [changePassword] = useChangePasswordMutation();
  const [deleteAccount] = useDeleteAccountMutation();

  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Success message state
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleUpdatePassword = async () => {
    if (newPwd !== confirmPwd) {
      setErrorMessage("New passwords do not match");
      return;
    }

    if (newPwd.length < 6) {
      setErrorMessage("New password must be at least 6 characters");
      return;
    }

    try {
      await changePassword({
        currentPassword: currentPwd,
        newPassword: newPwd,
      }).unwrap();

      setShowSuccess(true);
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      setErrorMessage("");

      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Failed to update password");
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteAccount().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Failed to delete account");
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="space-y-5 relative">
      {showSuccess && (
        <div className="fixed top-5 right-5 z-50 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="text-lg">✅</span>
          <span className="text-[13px] md:text-[14px] font-medium">
            Password updated successfully!
          </span>
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-[13px]">
          {errorMessage}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-1">
          Security
        </h2>
        <p className="text-[12px] md:text-[14px] text-gray-400 mb-6">
          Change your password and manage security preferences
        </p>

        <div className="space-y-5 mb-6">
          <div>
            <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              className="w-full border-b border-gray-200 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
              New Password
            </label>
            <input
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              className="w-full border-b border-gray-200 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              className="w-full border-b border-gray-200 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <button
          onClick={handleUpdatePassword}
          className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-[12px] md:px-5 md:py-2.5 md:text-[13px] rounded-xl font-semibold transition-colors cursor-pointer"
        >
          Update password
        </button>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl border border-red-200 p-6">
        <h2 className="text-[16px] md:text-[18px] font-bold text-red-500 mb-1">
          Danger Zone
        </h2>
        <p className="text-[12px] md:text-[14px] text-gray-400 mb-5">
          Irreversible actions that affect your account
        </p>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-[12px] md:px-5 md:py-2.5 md:text-[13px] rounded-xl font-semibold transition-colors cursor-pointer"
        >
          Delete Account
        </button>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-[15px] md:text-[16px] font-bold text-gray-900 mb-2">
              Delete Account
            </h3>
            <p className="text-[13px] md:text-[14px] text-gray-500 mb-6">
              Are you sure you want to delete your account? This action cannot
              be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 border border-gray-200 text-gray-700 py-2.5 rounded-xl text-[13px] md:text-[14px] font-medium hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-[13px] md:text-[14px] font-medium transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
