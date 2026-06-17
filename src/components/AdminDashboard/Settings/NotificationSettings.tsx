import React, { useState } from "react";
import { Edit2 } from "lucide-react";
import Swal from "sweetalert2";

interface NotificationOption {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

const NotificationSettings: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [emailOptions, setEmailOptions] = useState<NotificationOption[]>([
    {
      id: "weekly_updates",
      title: "Weekly platform updates",
      description: "Receive weekly updates about student enrollments, earnings, and course engagement stats.",
      enabled: true,
    },
    {
      id: "billing_reminders",
      title: "Billing & Payment reminders",
      description: "Get notified when student payments are processed or payouts are executed.",
      enabled: true,
    },
    {
      id: "ticket_alerts",
      title: "Support Ticket alerts",
      description: "Receive immediate alerts when new support tickets are opened by users.",
      enabled: false,
    },
  ]);

  const [pushOptions, setPushOptions] = useState<NotificationOption[]>([
    {
      id: "class_registration",
      title: "Class registration alerts",
      description: "Get notified on screen immediately when a new student joins a group class.",
      enabled: true,
    },
    {
      id: "system_maintenance",
      title: "System maintenance updates",
      description: "Get notification for scheduled platform upgrades and security patches.",
      enabled: false,
    },
  ]);

  const handleToggleEmail = (id: string) => {
    if (!isEditing) return;
    setEmailOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, enabled: !opt.enabled } : opt))
    );
  };

  const handleTogglePush = (id: string) => {
    if (!isEditing) return;
    setPushOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, enabled: !opt.enabled } : opt))
    );
  };

  const handleSave = () => {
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
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2"
      }
    });
  };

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

        {/* Email Notifications Segment */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 font-sans uppercase tracking-wider">
            Email Notifications
          </h3>
          <div className="divide-y divide-gray-50">
            {emailOptions.map((opt) => (
              <div key={opt.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div className="space-y-0.5 pr-4">
                  <p className="text-sm font-bold text-gray-800 font-sans">{opt.title}</p>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">{opt.description}</p>
                </div>
                
                {/* Premium Switch UI */}
                <button
                  type="button"
                  disabled={!isEditing}
                  onClick={() => handleToggleEmail(opt.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${
                    opt.enabled ? "bg-emerald-500" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                      opt.enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Push Notifications Segment */}
        <div className="space-y-4 pt-4 border-t border-gray-50">
          <h3 className="text-sm font-semibold text-gray-900 font-sans uppercase tracking-wider">
            Push Notifications
          </h3>
          <div className="divide-y divide-gray-50">
            {pushOptions.map((opt) => (
              <div key={opt.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div className="space-y-0.5 pr-4">
                  <p className="text-sm font-bold text-gray-800 font-sans">{opt.title}</p>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">{opt.description}</p>
                </div>
                
                {/* Premium Switch UI */}
                <button
                  type="button"
                  disabled={!isEditing}
                  onClick={() => handleTogglePush(opt.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${
                    opt.enabled ? "bg-emerald-500" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                      opt.enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          disabled={!isEditing}
          className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm"
        >
          Save changes
        </button>
      </div>

    </div>
  );
};

export default NotificationSettings;
