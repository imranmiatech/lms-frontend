import React from "react";

export default function DangerZone() {
  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#E14B5A] mb-3">
        Danger Zone
      </h2>
      <p className="text-[13px] sm:text-[14px] text-[#4B5563] mb-6">
        Irreversible actions that affect your account
      </p>

      <button className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#E14B5A] hover:bg-[#c94150] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors">
        Delete Account
      </button>
    </div>
  );
}
