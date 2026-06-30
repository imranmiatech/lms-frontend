import DashboardCard from "./DashboardCard";
import RevenueUserJoiningChart from "./RevenueUserJoiningChart";
import TeacherRequest from "./TeacherRequest";
import { useGetDashboardHomeQuery } from "@/redux/features/admin/Dashboard/dashboardCardChartApi";

const AdminDashboard = () => {
  const { data: response, isLoading } = useGetDashboardHomeQuery();
  const dashboardData = response?.data;

  // Map backend cards details to format required by DashboardCard
  const statusData = dashboardData?.cards?.items?.map((item) => {
    const key = item.key;
    const cardsObj = (dashboardData.cards || {}) as any;
    const detail = cardsObj[key];

    let amount = "";
    if (item.valueType === "currency") {
      amount = `€${item.value.toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })}`;
    } else {
      amount = item.value.toLocaleString();
    }

    let change: string | undefined = undefined;
    let unit: string | undefined = undefined;

    if (key === "totalRevenue" && detail?.changePercentage !== undefined) {
      change = `${detail.changePercentage >= 0 ? "+" : ""}${detail.changePercentage}%`;
      unit = "vs last month";
    } else if (key === "totalUser" && detail?.changeThisMonth !== undefined) {
      change = `${detail.changeThisMonth >= 0 ? "+" : ""}${detail.changeThisMonth}`;
      unit = "this month";
    }

    return {
      title: item.label,
      amount,
      change,
      unit,
    };
  });

  return (
    <div className="space-y-6">
      {/* Dynamic Header */}

      {/* Cards Grid */}
      <div>
        <DashboardCard statusData={statusData} isLoading={isLoading} />
      </div>

      {/* Charts Grid */}
      <div>
        <RevenueUserJoiningChart
          revenueOverview={dashboardData?.revenueOverview}
          userJoining={dashboardData?.userJoining}
          isLoading={isLoading}
        />
      </div>

      {/* Teacher Request Table */}
      <div>
        <TeacherRequest />
      </div>
    </div>
  );
};

export default AdminDashboard;
