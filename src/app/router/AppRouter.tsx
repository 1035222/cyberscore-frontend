import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider";
import { AppShell } from "../layout/AppShell";
import { LandingPage } from "../../features/landing/components/LandingPage";
import { LoginPage } from "../../features/auth/components/LoginPage";
import { CyberScorePage } from "../../features/cyberscore/components/CyberScorePage";
import { DashboardPage } from "../../features/dashboard/components/DashboardPage";
import { VulnerabilitiesPage } from "../../features/vulnerabilities/components/VulnerabilitiesPage";
import { DependencyScanPage } from "../../features/dependency-scan/components/DependencyScanPage";
import { ReportsPage } from "../../features/reports/components/ReportsPage";
import { BackupsChecklistPage } from "../../features/backups-checklist/components/BackupsChecklistPage";
import { WebsiteScanPage } from "../../features/website-scan/components/WebsiteScanPage";
import { UsersPermissionsPage } from "../../features/users-permissions/components/UsersPermissionsPage";
import { ApiSecurityScanPage } from "../../features/api-security-scan/components/ApiSecurityScanPage";
import { CompanyProfilePage } from "../../features/company-profile/components/CompanyProfilePage";
import { ScoreHistoryPage } from "../../features/score-history/components/ScoreHistoryPage";
import { AiAssistantPage } from "../../features/ai-assistant/components/AiAssistantPage";
import styles from "./AppRouter.module.css";

function ProtectedLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className={styles.loading}>Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/cyberscore" element={<CyberScorePage />} />
          <Route path="/vulnerabilities" element={<VulnerabilitiesPage />} />
          <Route path="/dependency-scan" element={<DependencyScanPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/backups-checklist" element={<BackupsChecklistPage />} />
          <Route path="/website-scan" element={<WebsiteScanPage />} />
          <Route path="/users-permissions" element={<UsersPermissionsPage />} />
          <Route path="/api-security-scan" element={<ApiSecurityScanPage />} />
          <Route path="/company-profile" element={<CompanyProfilePage />} />
          <Route path="/score-history" element={<ScoreHistoryPage />} />
          <Route path="/ai-assistant" element={<AiAssistantPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}