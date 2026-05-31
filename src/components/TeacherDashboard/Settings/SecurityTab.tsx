import { useState } from "react";

export default function SecurityTab() {
  const [currentPwd, setCurrentPwd] = useState("***********");
  const [newPwd, setNewPwd] = useState("***********");
  const [confirmPwd, setConfirmPwd] = useState("***********");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleUpdate = () => {
    // handle update password
    alert("Password updated successfully!");
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-[18px] font-bold text-gray-900 mb-1">Security</h2>
        <p className="text-[14px] text-gray-400 mb-6">
          Change your password and manage security preferences
        </p>

        <div className="space-y-5 mb-6">
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              className="w-full border-b border-gray-200 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
              New Password
            </label>
            <input
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              className="w-full border-b border-gray-200 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              className="w-full border-b border-gray-200 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-500 transition-colors bg-transparent"
            />
          </div>
        </div>

        <button
          onClick={handleUpdate}
          className="bg-gray-800 hover:bg-gray-700 text-white px-7 py-3 rounded-xl text-[14px] font-semibold transition-colors"
        >
          Update password
        </button>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl border border-red-200 p-6">
        <h2 className="text-[18px] font-bold text-red-500 mb-1">Danger Zone</h2>
        <p className="text-[14px] text-gray-400 mb-5">
          Irreversible actions that affect your account
        </p>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-xl text-[14px] font-semibold transition-colors"
        >
          Delete Account
        </button>
      </div>

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-[16px] font-bold text-gray-900 mb-2">
              Delete Account
            </h3>
            <p className="text-[14px] text-gray-500 mb-6">
              Are you sure you want to delete your account? This action cannot
              be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 border border-gray-200 text-gray-700 py-2.5 rounded-xl text-[14px] font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-[14px] font-medium transition-colors"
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
