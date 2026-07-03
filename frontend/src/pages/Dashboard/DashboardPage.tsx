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

function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Track your resumes, job descriptions, saved jobs, and AI analysis results."
      />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Resumes" value={0} icon={FileText} />
        <StatCard title="Job Descriptions" value={0} icon={Briefcase} />
        <StatCard title="Saved Jobs" value={0} icon={BookmarkCheck} />
        <StatCard title="AI Analyses" value={0} icon={Sparkles} />
        <StatCard title="Avg Match Score" value="0%" icon={Target} />
        <StatCard title="Avg ATS Score" value="0%" icon={BarChart3} />
      </div>
    </div>
  );
}

export default DashboardPage;