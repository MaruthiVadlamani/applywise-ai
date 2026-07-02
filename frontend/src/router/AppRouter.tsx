import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";

import DashboardPage from "@/pages/Dashboard/DashboardPage";
import ResumesPage from "@/pages/Resumes/ResumesPage";
import JobsPage from "@/pages/Jobs/JobsPage";
import AnalysisPage from "@/pages/Analysis/AnalysisPage";
import SavedJobsPage from "@/pages/SavedJobs/SavedJobsPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/resumes" element={<ResumesPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/saved-jobs" element={<SavedJobsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;