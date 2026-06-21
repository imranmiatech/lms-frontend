import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import GroupClassTable from "@/components/AdminDashboard/GroupClass/GroupClassTable";

const GroupClassPage = () => {
  return (
    <div className="space-y-6">
      <SectionTitleDashboard
        title="Group Classes"
        description="Manage group learning sessions and classes."
      />
      <GroupClassTable />
    </div>
  );
};

export default GroupClassPage;
