import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { toast } from "sonner";
import {
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
  type NotificationPreferences,
} from "@/redux/features/studentDashboard/settings/settingsApi";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

const NOTIFICATION_CONFIG = [
  {
    id: "notifyCourseUpdates",
    title: "Course updates",
    description:
      "Get notified when there are updates to your enrolled courses.",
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

function getErrorMessage(err: FetchBaseQueryError | SerializedError): string {
  if ("status" in err) {
    const data = err.data as { message?: string } | undefined;
    return data?.message ?? "Failed to update notification preferences";
  }

  if ("message" in err && typeof err.message === "string") {
    return err.message;
  }

  return "Something went wrong.";
}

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
      className={`relative inline-flex h-6 w-10 md:h-7 md:w-12 items-center rounded-full transition-colors ${
        enabled ? "bg-orange-400" : "bg-gray-200"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 md:h-5 md:w-5 transform rounded-full bg-white shadow-md transition-transform ${
          enabled ? "translate-x-5 md:translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function NotificationTab() {
  const { data, isLoading } = useGetNotificationPreferencesQuery();
  const [updatePrefs, { isLoading: isUpdating }] =
    useUpdateNotificationPreferencesMutation();

  const [preferences, setPreferences] = useState<NotificationPreferences>({
    notifyCourseUpdates: true,
    notifyNewContent: true,
    notifyLessonReminders: true,
    notifyNewMessages: true,
    notifyWeeklyDigest: false,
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
    } catch (err: unknown) {
      toast.error(
        getErrorMessage(err as FetchBaseQueryError | SerializedError),
      );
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

        <div className="divide-y divide-gray-100">
          {NOTIFICATION_CONFIG.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-4 md:py-5"
            >
              <div>
                <p className="font-semibold text-gray-800">{item.title}</p>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>

              <Toggle
                enabled={
                  preferences[item.id as keyof NotificationPreferences] ?? false
                }
                onChange={() =>
                  toggle(item.id as keyof NotificationPreferences)
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={handleSave}
          disabled={isUpdating}
          className="bg-[#0E3128] text-white px-5 py-2 rounded-xl disabled:opacity-50"
        >
          {isUpdating ? "Saving..." : "Save changes"}
        </button>
      </div>

      {isSaved && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-2xl text-center">
            <CheckCircle className="text-green-600 w-10 h-10 mx-auto mb-3" />
            <h3 className="font-bold text-lg">Saved Successfully!</h3>
            <p className="text-gray-500 text-sm mb-4">
              Preferences updated successfully.
            </p>

            <button
              onClick={() => setIsSaved(false)}
              className="bg-[#0E3128] text-white px-4 py-2 rounded-xl"
            >
              Great
            </button>
          </div>
        </div>
      )}
    </>
  );
}
