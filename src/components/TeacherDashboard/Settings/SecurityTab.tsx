import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { useChangePasswordMutation } from "@/redux/features/studentDashboard/settings/settingsApi";
import { useDeleteMyAccountMutation } from "@/redux/features/auth/authApi";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

export default function SecurityTab() {
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const [changePassword, { isLoading: isChangingPwd }] =
    useChangePasswordMutation();

  const [deleteAccount, { isLoading: isDeleting }] =
    useDeleteMyAccountMutation();

  // ✅ SAFE error handler (NO any)
  const getErrorMessage = (err: unknown): string => {
    if (typeof err === "object" && err !== null) {
      // RTK Query FetchBaseQueryError
      if ("status" in err) {
        const e = err as FetchBaseQueryError;
        const data = e.data as { message?: string } | undefined;
        return data?.message || "Request failed. Please try again.";
      }

      // SerializedError
      if ("message" in err) {
        const e = err as SerializedError;
        return e.message || "Something went wrong.";
      }
    }

    return "Something went wrong.";
  };

  const handleUpdate = async () => {
    if (!currentPwd || !newPwd || !confirmPwd) {
      toast.error("Please fill in all password fields.");
      return;
    }

    if (newPwd !== confirmPwd) {
      toast.error("New password and confirm password do not match.");
      return;
    }

    if (newPwd.length < 6) {
      toast.error("New password must be at least 6 characters long.");
      return;
    }

    try {
      const res = await changePassword({
        currentPassword: currentPwd,
        newPassword: newPwd,
      }).unwrap();

      toast.success(res?.message || "Password changed successfully.");

      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    try {
      await deleteAccount().unwrap();
      toast.success("Account deleted successfully.");
      setShowDeleteConfirm(false);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className="space-y-5 relative">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-1">
          Security
        </h2>

        <p className="text-[12px] md:text-[14px] text-gray-400 mb-6">
          Change your password and manage security preferences
        </p>

        <div className="space-y-5 mb-6">
          {[
            [
              "Current Password",
              currentPwd,
              setCurrentPwd,
              showCurrentPwd,
              setShowCurrentPwd,
            ],
            ["New Password", newPwd, setNewPwd, showNewPwd, setShowNewPwd],
            [
              "Confirm New Password",
              confirmPwd,
              setConfirmPwd,
              showConfirmPwd,
              setShowConfirmPwd,
            ],
          ].map(([label, val, setter, show, setShow]) => (
            <div key={label as string}>
              <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
                {label as string}
              </label>

              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  value={val as string}
                  placeholder="***********"
                  onChange={(e) =>
                    (setter as React.Dispatch<React.SetStateAction<string>>)(
                      e.target.value,
                    )
                  }
                  className="w-full border-b border-gray-200 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent pr-10"
                />

                <button
                  type="button"
                  onClick={() =>
                    (setShow as React.Dispatch<React.SetStateAction<boolean>>)(
                      !(show as boolean),
                    )
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleUpdate}
          disabled={isChangingPwd}
          className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-xl font-semibold disabled:opacity-50"
        >
          {isChangingPwd ? "Updating..." : "Update password"}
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
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold"
        >
          Delete Account
        </button>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-[16px] font-bold mb-2">Delete Account</h3>
            <p className="text-[14px] text-gray-500 mb-6">
              Are you sure? This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 border py-2 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 bg-red-500 text-white py-2 rounded-xl disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
