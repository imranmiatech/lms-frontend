import { useState } from "react";
import { CheckCircle } from "lucide-react"; // পপ-আপে আইকন ব্যবহারের জন্য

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
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [isSaved, setIsSaved] = useState(false); // পপ-আপের জন্য স্টেট

  const toggle = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n)),
    );
  };

  const handleSave = () => {
    // এখানে চাইলে সেভ লজিক অ্যাড করতে পারেন
    setIsSaved(true);
  };

  return (
    <>
      {/* 1. মেইন নোটিফিকেশন বক্স (Wrapper) */}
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

      {/* 2. বক্সের বাইরের বাটন */}
      <div className="mt-6">
        <button
          onClick={handleSave}
          className="bg-[#0E3128] hover:bg-black text-white
    px-3 py-1.5 text-[11px]
    sm:px-4 sm:py-2 sm:text-[12px]
    md:px-5 md:py-2.5 md:text-[13px]
    rounded-xl lg:font-bold md:font-medium sm:font-light transition-all active:scale-95 cursor-pointer shadow-sm"
        >
          Save bank account
        </button>
      </div>

      {/* 3. সাকসেস পপ-আপ (Modal) */}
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
