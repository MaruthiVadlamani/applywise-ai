import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";
import ProtectedRoute from "@/router/ProtectedRoute";

import DashboardPage from "@/pages/Dashboard/DashboardPage";
import ResumesPage from "@/pages/Resumes/ResumesPage";
import JobsPage from "@/pages/Jobs/JobsPage";
import AnalysisPage from "@/pages/Analysis/AnalysisPage";
import SavedJobsPage from "@/pages/SavedJobs/SavedJobsPage";

import LoginPage from "@/pages/Auth/LoginPage";
import RegisterPage from "@/pages/Auth/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/resumes" element={<ResumesPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/saved-jobs" element={<SavedJobsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;