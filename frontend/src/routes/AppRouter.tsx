import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import AIAssistantPage from "../features/ai/pages/AIAssistantPage";
import AnalyticsPage from "../features/analytics/pages/AnalyticsPage";
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage";
import SignInPage from "../features/auth/pages/SignInPage";
import SignUpPage from "../features/auth/pages/SignUpPage";
import OverviewPage from "../features/dashboard/pages/OverviewPage";
import ProjectsPage from "../features/projects/pages/ProjectsPage";
import ReportsPage from "../features/reports/pages/ReportsPage";
import SettingsPage from "../features/settings/pages/SettingsPage";
import MainLayout from "../layouts/MainLayout";
import LandingPage from "../pages/Landing/LandingPage";
import NotFoundPage from "../pages/NotFound/NotFoundPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout><LandingPage /></MainLayout>} />
        <Route path="/dashboard" element={<DashboardLayout><OverviewPage /></DashboardLayout>} />
        <Route path="/projects" element={<DashboardLayout><ProjectsPage /></DashboardLayout>} />
        <Route path="/analytics" element={<DashboardLayout><AnalyticsPage /></DashboardLayout>} />
        <Route path="/ai" element={<DashboardLayout><AIAssistantPage /></DashboardLayout>} />
        <Route path="/reports" element={<DashboardLayout><ReportsPage /></DashboardLayout>} />
        <Route path="/settings" element={<DashboardLayout><SettingsPage /></DashboardLayout>} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<MainLayout><NotFoundPage /></MainLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
