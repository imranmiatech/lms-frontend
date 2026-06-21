// components/TeacherDashboard/Settings/NotificationTab.tsx

import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import {
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} from "../../../redux/features/TeacherDashApi/settings/settingsApi";
import { NotificationPreferences } from "../../../redux/features/TeacherDashApi/settings/settingsTypes";

interface NotificationItem {
  id: keyof NotificationPreferences;
  title: string;
  description: string;
  enabled: boolean;
}

const INITIAL_NOTIFICATIONS: Omit<NotificationItem, "enabled">[] = [
  {
    id: "notifyCourseUpdates",
    title: "Course Updates",
    description: "Get notified when your courses are updated.",
  },
  {
    id: "notifyNewContent",
    title: "New Content",
    description: "When new content is added to your courses",
  },
  {
    id: "notifyLessonReminders",
    title: "Lesson reminders",
    description: "30 minutes before each session starts",
  },
  {
    id: "notifyNewMessages",
    title: "New Messages",
    description: "When you receive new messages",
  },
  {
    id: "notifyWeeklyDigest",
    title: "Weekly Digest",
    description: "Weekly summary of your activity",
  },
];

function Toggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: () => void;
}) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-10 md:h-7 md:w-12 items-center rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
        enabled ? "bg-orange-400" : "bg-gray-200"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 md:h-5 md:w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
          enabled ? "translate-x-5 md:translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function NotificationTab() {
  const { data: preferencesData, isLoading } =
    useGetNotificationPreferencesQuery();
  const [updatePreferences] = useUpdateNotificationPreferencesMutation();

  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS.map((item) => ({
      ...item,
      enabled: true,
    })),
  );
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (preferencesData?.data) {
      const prefs = preferencesData.data;
      setNotifications(
        INITIAL_NOTIFICATIONS.map((item) => ({
          ...item,
          enabled: prefs[item.id] ?? true,
        })),
      );
    }
  }, [preferencesData]);

  const toggle = (id: keyof NotificationPreferences) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n)),
    );
  };

  const handleSave = async () => {
    const preferences = notifications.reduce((acc, curr) => {
      acc[curr.id] = curr.enabled;
      return acc;
    }, {} as NotificationPreferences);

    try {
      await updatePreferences(preferences).unwrap();
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save notification preferences:", error);
    }
  };

  if (isLoading) {
    return <div className="p-6 text-center">Loading preferences...</div>;
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-5 md:p-6 shadow-sm">
        <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-1">
          Notification
        </h2>
        <p className="text-[12px] md:text-[14px] text-gray-400 mb-6">
          Manage notification and preferences
        </p>

        <hr className="text-gray-200" />

        <div className="divide-y divide-gray-100">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-4 md:py-5"
            >
              <div>
                <p className="text-[13px] md:text-[15px] font-semibold text-gray-800 mb-0.5">
                  {item.title}
                </p>
                <p className="text-[11px] md:text-[13px] text-gray-400">
                  {item.description}
                </p>
              </div>
              <Toggle enabled={item.enabled} onChange={() => toggle(item.id)} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={handleSave}
          className="bg-[#0E3128] hover:bg-black text-white px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-[12px] md:px-5 md:py-2.5 md:text-[13px] rounded-xl lg:font-bold md:font-medium sm:font-light transition-all active:scale-95 cursor-pointer shadow-sm"
        >
          Save bank account
        </button>
      </div>

      {isSaved && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Saved Successfully!
            </h3>
            <p className="text-gray-500 text-[14px] mb-8">
              Your notification preferences and bank details have been updated.
            </p>

            <button
              onClick={() => setIsSaved(false)}
              className="w-full py-3 bg-[#0E3128] text-white rounded-xl text-[14px] font-bold hover:bg-black transition-all cursor-pointer"
            >
              Great, thanks!
            </button>
          </div>
        </div>
      )}
    </>
  );
}
