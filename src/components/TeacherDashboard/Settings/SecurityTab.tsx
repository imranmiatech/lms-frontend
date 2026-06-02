import { useState } from "react";

export default function SecurityTab() {
  const [currentPwd, setCurrentPwd] = useState("***********");
  const [newPwd, setNewPwd] = useState("***********");
  const [confirmPwd, setConfirmPwd] = useState("***********");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Success message state
  const [showSuccess, setShowSuccess] = useState(false);

  const handleUpdate = () => {
    // Alert er poriborte state update
    setShowSuccess(true);
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");

    // 3 second por message ta chole jabe
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-5 relative">
      {/* Success Notification Popup */}
      {showSuccess && (
        <div className="fixed top-5 right-5 z-[100] bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="text-lg">✅</span>
          <span className="text-[13px] md:text-[14px] font-medium">
            Password updated successfully!
          </span>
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
          {[
            ["Current Password", currentPwd, setCurrentPwd],
            ["New Password", newPwd, setNewPwd],
            ["Confirm New Password", confirmPwd, setConfirmPwd],
          ].map(([label, val, setter]) => (
            <div key={label as string}>
              <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
                {label as string}
              </label>
              <input
                type="password"
                value={val as string}
                onChange={(e) =>
                  (setter as React.Dispatch<React.SetStateAction<string>>)(
                    e.target.value,
                  )
                }
                className="w-full border-b border-gray-200 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleUpdate}
          className="bg-gray-800 hover:bg-gray-700 text-white
            px-3 py-1.5 text-[11px]
            sm:px-4 sm:py-2 sm:text-[12px]
            md:px-5 md:py-2.5 md:text-[13px]
            rounded-xl font-semibold transition-colors cursor-pointer"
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
          className="bg-red-500 hover:bg-red-600 text-white
            px-3 py-1.5 text-[11px]
            sm:px-4 sm:py-2 sm:text-[12px]
            md:px-5 md:py-2.5 md:text-[13px]
            rounded-xl font-semibold transition-colors cursor-pointer"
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
                onClick={() => setShowDeleteConfirm(false)}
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
