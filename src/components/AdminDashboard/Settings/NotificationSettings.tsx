import React, { useState, useEffect } from "react";
import { Edit2, Loader2 } from "lucide-react";
import Swal from "sweetalert2";
import {
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} from "@/redux/features/admin/adminSetting/adminSettingApi";

interface NotificationOption {
  key: "notifyCourseUpdates" | "notifyNewContent" | "notifyLessonReminders" | "notifyNewMessages" | "notifyWeeklyDigest";
  title: string;
  description: string;
}

const NOTIFICATION_OPTIONS: NotificationOption[] = [
  {
    key: "notifyCourseUpdates",
    title: "Course updates",
    description: "Receive notifications about course changes, status updates, and modifications.",
  },
  {
    key: "notifyNewContent",
    title: "New content alerts",
    description: "Get notified when new learning materials, courses, or guides are uploaded.",
  },
  {
    key: "notifyLessonReminders",
    title: "Lesson reminders",
    description: "Receive notifications reminding you of upcoming lessons and bookings.",
  },
  {
    key: "notifyNewMessages",
    title: "New message alerts",
    description: "Get notified immediately when you receive a message from a student or tutor.",
  },
  {
    key: "notifyWeeklyDigest",
    title: "Weekly activity digest",
    description: "Receive a weekly summary report of platform activity, transactions, and user sign-ups.",
  },
];

const NotificationSettings: React.FC = () => {
  const { data: prefResponse, isLoading: isPrefLoading } = useGetNotificationPreferencesQuery();
  const [updateNotificationPreferences, { isLoading: isSaving }] = useUpdateNotificationPreferencesMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [preferences, setPreferences] = useState({
    notifyCourseUpdates: true,
    notifyNewContent: true,
    notifyLessonReminders: true,
    notifyNewMessages: true,
    notifyWeeklyDigest: false,
  });

  // Populate state from API response
  useEffect(() => {
    if (prefResponse?.data) {
      const data = prefResponse.data;
      setPreferences({
        notifyCourseUpdates: data.notifyCourseUpdates ?? true,
        notifyNewContent: data.notifyNewContent ?? true,
        notifyLessonReminders: data.notifyLessonReminders ?? true,
        notifyNewMessages: data.notifyNewMessages ?? true,
        notifyWeeklyDigest: data.notifyWeeklyDigest ?? false,
      });
    }
  }, [prefResponse]);

  const handleToggle = (key: keyof typeof preferences) => {
    if (!isEditing) return;
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = async () => {
    try {
      await updateNotificationPreferences(preferences).unwrap();
      setIsEditing(false);
      Swal.fire({
        title: "Settings Saved!",
        text: "Notification rules have been successfully updated.",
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
        text: err?.data?.message || "Failed to update notification preferences.",
        icon: "error",
        confirmButtonColor: "#D92D20",
      });
    }
  };

  if (isPrefLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3 bg-white border border-gray-100 rounded-2xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)]">
        <Loader2 className="w-8 h-8 text-[#052318] animate-spin" />
        <p className="text-sm text-gray-500 font-sans font-medium">
          Loading notification settings...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Notification Settings Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-8">
        {/* Header Row */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-5">
          <h2 className="text-[17px] font-bold text-gray-900 font-sans">
            Notification Settings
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

        {/* Notifications Segment */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 font-sans uppercase tracking-wider">
            Email & Platform Notifications
          </h3>
          <div className="divide-y divide-gray-50">
            {NOTIFICATION_OPTIONS.map((opt) => {
              const isEnabled = preferences[opt.key];
              return (
                <div key={opt.key} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                  <div className="space-y-0.5 pr-4">
                    <p className="text-sm font-bold text-gray-800 font-sans">{opt.title}</p>
                    <p className="text-xs text-gray-500 font-sans leading-relaxed">{opt.description}</p>
                  </div>

                  {/* Switch UI */}
                  <button
                    type="button"
                    disabled={!isEditing}
                    onClick={() => handleToggle(opt.key)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${
                      isEnabled ? "bg-emerald-500" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                      isEnabled ? "translate-x-5" : "translate-x-0"
                    }`}
                    />
                  </button>
                </div>
              );
            })}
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

export default NotificationSettings;
