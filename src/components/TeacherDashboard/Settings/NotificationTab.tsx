import { useState } from "react";

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "enroll",
    title: "Enroll Notification",
    description: "Get notified when anyone enroll you course.",
    enabled: true,
  },
  {
    id: "payment",
    title: "Payment received",
    description: "When payment is confirmed for a session",
    enabled: true,
  },
  {
    id: "lesson",
    title: "Lesson reminders",
    description: "30 minutes before each session starts",
    enabled: true,
  },
  {
    id: "payout",
    title: "Payout notifications",
    description: "When your payout is processed",
    enabled: true,
  },
  {
    id: "enrollment",
    title: "Enrollment updates",
    description: "When students join your courses",
    enabled: true,
  },
  {
    id: "marketing",
    title: "Marketing emails",
    description: "Platform tips and product updates",
    enabled: true,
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
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
        enabled ? "bg-orange-400" : "bg-gray-200"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function NotificationTab() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );

  const toggle = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n)),
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-1">
        Notification
      </h2>
      <p className="text-[12px] md:text-[14px] text-gray-400 mb-6">
        Manage notification and preferences
      </p>

      <div className="divide-y divide-gray-100">
        {notifications.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between py-4 md:py-5"
          >
            <div>
              <p className="text-[13px] md:text-[15px] font-medium text-gray-800 mb-0.5">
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
  );
}
