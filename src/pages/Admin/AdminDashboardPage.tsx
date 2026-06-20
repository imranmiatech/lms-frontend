import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import AdminDashboard from "@/components/AdminDashboard/Dashboard/AdminDashboard";

const AdminDashboardPage = () => {
  return (
    <div className="space-y-6">
      <SectionTitleDashboard
        title="Admin Dashboard"
        description="Manage your admin settings and view analytics."
      />
      <AdminDashboard />
    </div>
  );
};

export default AdminDashboardPage;
