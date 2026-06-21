import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { 
  useGetNotificationPreferencesQuery, 
  useUpdateNotificationPreferencesMutation,
  NotificationPreferences 
} from "@/redux/features/studentDashboard/settings/settingsApi";

const NOTIFICATION_CONFIG = [
  {
    id: "notifyCourseUpdates",
    title: "Course updates",
    description: "Get notified when there are updates to your enrolled courses.",
  },
  {
    id: "notifyNewContent",
    title: "New content",
    description: "Get notified when new content is added to your courses.",
  },
  {
    id: "notifyLessonReminders",
    title: "Lesson reminders",
    description: "30 minutes before each session starts.",
  },
  {
    id: "notifyNewMessages",
    title: "New messages",
    description: "When you receive a new direct message.",
  },
  {
    id: "notifyWeeklyDigest",
    title: "Weekly digest",
    description: "Weekly summary of your activity and upcoming lessons.",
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
  const { data, isLoading } = useGetNotificationPreferencesQuery();
  const [updatePrefs, { isLoading: isUpdating }] = useUpdateNotificationPreferencesMutation();

  const [preferences, setPreferences] = useState<NotificationPreferences>({
    notifyCourseUpdates: true,
    notifyNewContent: true,
    notifyLessonReminders: true,
    notifyNewMessages: true,
    notifyWeeklyDigest: false
  });

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (data?.data) {
      setPreferences(data.data);
    }
  }, [data]);

  const toggle = (id: keyof NotificationPreferences) => {
    setPreferences((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSave = async () => {
    try {
      await updatePrefs(preferences).unwrap();
      setIsSaved(true);
      toast.success("Notification preferences updated successfully");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update notification preferences");
    }
  };

  if (isLoading) {
    return <div className="p-6 text-gray-500">Loading preferences...</div>;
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
          {NOTIFICATION_CONFIG.map((item) => (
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
              <Toggle enabled={preferences[item.id as keyof NotificationPreferences] || false} onChange={() => toggle(item.id as keyof NotificationPreferences)} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={handleSave}
          disabled={isUpdating}
          className="bg-[#0E3128] hover:bg-black text-white
    px-3 py-1.5 text-[11px]
    sm:px-4 sm:py-2 sm:text-[12px]
    md:px-5 md:py-2.5 md:text-[13px]
    rounded-xl lg:font-bold md:font-medium sm:font-light transition-all active:scale-95 cursor-pointer shadow-sm disabled:opacity-50"
        >
          {isUpdating ? "Saving..." : "Save changes"}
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
              Your notification preferences have been updated successfully.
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
