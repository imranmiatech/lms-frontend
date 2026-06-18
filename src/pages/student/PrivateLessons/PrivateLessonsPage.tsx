import PrivateLessonsTable from "./components/PrivateLessonsTable";

export default function PrivateLessonsPage() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-[#111827] mb-2">
          Private Lessons
        </h1>
        <p className="text-[#6B7280] text-sm">
          Manage your upcoming and past 1-on-1 private lessons
        </p>
      </div>

      <div className="flex-1 w-full">
        <PrivateLessonsTable />
      </div>
    </div>
  );
}
