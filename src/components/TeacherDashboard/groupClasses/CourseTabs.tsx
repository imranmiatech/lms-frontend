export type TabType = "Students" | "Lessons" | "Resources";

const TABS: TabType[] = ["Students", "Lessons", "Resources"];

interface CourseTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function CourseTabs({
  activeTab,
  onTabChange,
}: CourseTabsProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 flex p-1 gap-1 w-fit">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-6 py-2 cursor-pointer rounded-xl text-[14px] font-medium transition-colors ${
            activeTab === tab
              ? "bg-[#EAEAEA] text-gray-900 font-semibold"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
