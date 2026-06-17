import DashboardCard from "./DashboardCard";
import RevenueUserJoiningChart from "./RevenueUserJoiningChart";

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <DashboardCard />
      </div>
      <div>
        <RevenueUserJoiningChart />
      </div>
    </div>
  );
};

export default AdminDashboard;
