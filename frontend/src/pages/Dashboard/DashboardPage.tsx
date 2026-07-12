import {
  BarChart3,
  BookmarkCheck,
  Briefcase,
  FileText,
  Sparkles,
  Target,
} from "lucide-react";

import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { useDashboard } from "@/hooks/useDashboard";

function DashboardPage() {
  const { data, isLoading, isError } = useDashboard();

  if (isLoading) {
    return <p className="text-slate-400">Loading dashboard...</p>;
  }

  if (isError || !data) {
    return <p className="text-red-400">Failed to load dashboard data.</p>;
  }

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Track your resumes, job descriptions, saved jobs, and AI analysis results."
      />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Resumes"
          value={data.total_resumes}
          icon={FileText}
        />

        <StatCard
          title="Job Descriptions"
          value={data.total_job_descriptions}
          icon={Briefcase}
        />

        <StatCard
          title="Saved Jobs"
          value={data.total_saved_jobs}
          icon={BookmarkCheck}
        />

        <StatCard
          title="AI Analyses"
          value={data.total_analyses}
          icon={Sparkles}
        />

        <StatCard
          title="Avg Match Score"
          value={`${data.average_match_score}%`}
          icon={Target}
        />

        <StatCard
          title="Avg ATS Score"
          value={`${data.average_ats_score}%`}
          icon={BarChart3}
        />
      </div>
    </div>
  );
}

export default DashboardPage;