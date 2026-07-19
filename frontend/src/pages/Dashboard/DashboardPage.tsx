import AnalyticsOverview from "@/features/dashboard/components/AnalyticsOverview";
import DashboardHeader from "@/features/dashboard/components/DashboardHeader";
import KPICards from "@/features/dashboard/components/KPICards";
import RecentActivity from "@/features/dashboard/components/RecentActivity";

function DashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader />
      <KPICards />
      <AnalyticsOverview />
      <RecentActivity />
    </div>
  );
}

export default DashboardPage;
