import React from "react";

export default function Security() {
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
          <input
            type="password"
            defaultValue="***********"
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors tracking-widest"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            New Password
          </label>
          <input
            type="password"
            defaultValue="***********"
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors tracking-widest"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            Confirm New Password
          </label>
          <input
            type="password"
            defaultValue="***********"
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors tracking-widest"
          />
        </div>
      </div>

      <button className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0E3128] hover:bg-[#0a241d] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors">
        Save changes
      </button>
    </div>
  );
}
