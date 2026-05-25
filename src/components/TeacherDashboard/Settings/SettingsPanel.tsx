import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Tab = "Profile" | "Security" | "Payment" | "Notification";

const TABS: Tab[] = ["Profile", "Security", "Payment", "Notification"];

// ─── Sub-Components ───────────────────────────────────────────────────────────
function TabBar({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <div className="flex items-center gap-6 border-b border-gray-200 mb-6">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`pb-3 text-[15px] font-medium transition-colors ${
            active === tab
              ? "text-gray-900 border-b-2 border-gray-900 -mb-px"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function ProfileForm() {
  const [name, setName] = useState("Sofia Martin");
  const [email, setEmail] = useState("sofia@gmail.com");

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <h2 className="text-[16px] font-bold text-gray-900 mb-5">
        Profile Information
      </h2>

      {/* Avatar Row */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src="https://i.pravatar.cc/80?img=11"
          alt="Profile"
          className="w-20 h-20 rounded-xl object-cover"
        />
        <div>
          <button className="px-4 py-2 rounded-lg bg-gray-600 text-white text-[13px] font-medium hover:bg-gray-500 transition-colors">
            Change Photo
          </button>
          <p className="text-[12px] text-gray-500 mt-2">
            JPG, PNG or GIF. Max size 2MB.
          </p>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
      </div>

      <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl text-[14px] font-semibold transition-colors">
        Save changes
      </button>
    </div>
  );
}

function PlaceholderTab({ label }: { label: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-center justify-center py-16">
      <span className="text-[14px] text-gray-400">
        {label} settings coming soon.
      </span>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function SettingsPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("Profile");

  return (
    <div className="p-8 bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[28px] font-bold text-gray-900">Settings</h1>
        <p className="text-[14px] text-gray-500 mt-1">
          Manage your account and preferences
        </p>
      </div>

      <TabBar active={activeTab} onChange={setActiveTab} />

      {activeTab === "Profile" && <ProfileForm />}
      {activeTab !== "Profile" && <PlaceholderTab label={activeTab} />}
    </div>
  );
}
