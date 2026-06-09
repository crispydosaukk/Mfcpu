import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ProductionPlanningDashboard from './pages/production-planning-dashboard';
import StockManagementDashboard from './pages/stock-management-dashboard';
import DispatchControlPanel from './pages/dispatch-control-panel';
import QualityApprovalInterface from './pages/quality-approval-interface';
import RawMaterialIssueTracking from './pages/raw-material-issue-tracking';
import ProductionStageMonitor from './pages/production-stage-monitor';
import WasteManagementInterface from './pages/waste-management-interface';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ProductionPlanningDashboard />} />
        <Route path="/production-planning-dashboard" element={<ProductionPlanningDashboard />} />
        <Route path="/stock-management-dashboard" element={<StockManagementDashboard />} />
        <Route path="/dispatch-control-panel" element={<DispatchControlPanel />} />
        <Route path="/quality-approval-interface" element={<QualityApprovalInterface />} />
        <Route path="/raw-material-issue-tracking" element={<RawMaterialIssueTracking />} />
        <Route path="/production-stage-monitor" element={<ProductionStageMonitor />} />
        <Route path="/waste-management-interface" element={<WasteManagementInterface />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
