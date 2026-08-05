import {
  ArrowRight,
  BarChart3,
  BookmarkCheck,
  Briefcase,
  CheckCircle2,
  FileText,
  Sparkles,
  Target,
  TrendingUp,
  Upload,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useDashboard } from "@/hooks/useDashboard";

function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading, isError } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-48 animate-pulse rounded-2xl bg-slate-900" />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-2xl bg-slate-900"
            />
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="h-56 animate-pulse rounded-2xl bg-slate-900" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-900" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-2xl border border-red-900/50 bg-red-950/30 p-8">
        <p className="font-semibold text-red-300">
          Failed to load dashboard data.
        </p>

        <p className="mt-2 text-sm text-red-400">
          Please refresh the page. The backend may be waking up after a period
          of inactivity.
        </p>
      </div>
    );
  }

  const matchScore = Math.min(
    Math.max(data.average_match_score, 0),
    100
  );

  const atsScore = Math.min(
    Math.max(data.average_ats_score, 0),
    100
  );

  const totalWorkspaceItems =
    data.total_resumes +
    data.total_job_descriptions +
    data.total_analyses +
    data.total_saved_jobs;

  const firstName = user?.full_name?.split(" ")[0];

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl border border-blue-900/40 bg-gradient-to-br from-blue-950/80 via-slate-900 to-slate-950 p-7 sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="relative flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-800/60 bg-blue-950/50 px-3 py-1.5 text-sm font-medium text-blue-300">
              <Sparkles className="h-4 w-4" />
              AI-powered application workspace
            </div>

            <PageHeader
              title={`Welcome back${firstName ? `, ${firstName}` : ""}`}
              description="Manage your resumes, compare opportunities, and turn AI insights into stronger applications."
            />

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {totalWorkspaceItems} workspace items
              </span>

              <span className="inline-flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-400" />
                {data.total_analyses} AI analyses completed
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              className="h-11 bg-blue-600 px-5 text-white shadow-lg shadow-blue-950/30 hover:bg-blue-700"
            >
              <Link to="/resumes">
                <Upload className="mr-2 h-4 w-4" />
                Upload Resume
              </Link>
            </Button>

            <Button
              asChild
              className="h-11 border border-slate-700 bg-slate-900/80 px-5 text-white hover:bg-slate-800"
            >
              <Link to="/analysis">
                <Sparkles className="mr-2 h-4 w-4" />
                Run Analysis
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-white">
            Workspace Overview
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Your application preparation activity at a glance.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
            title="AI Analyses"
            value={data.total_analyses}
            icon={Sparkles}
          />

          <StatCard
            title="Saved Jobs"
            value={data.total_saved_jobs}
            icon={BookmarkCheck}
          />
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-white">
            Performance Insights
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Average scores across all completed resume analyses.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <ScoreOverviewCard
            title="Average Match Score"
            score={matchScore}
            description="How closely your resumes align with selected job descriptions."
            insight={getMatchScoreInsight(matchScore)}
            icon={Target}
            variant="green"
          />

          <ScoreOverviewCard
            title="Average ATS Score"
            score={atsScore}
            description="How effectively your resumes are structured for applicant tracking systems."
            insight={getAtsScoreInsight(atsScore)}
            icon={BarChart3}
            variant="blue"
          />
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-white">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Continue preparing and improving your applications.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <QuickActionCard
            to="/resumes"
            title="Manage Resumes"
            description="Upload, search, and organize your resume files."
            icon={FileText}
            iconClassName="bg-blue-600/15 text-blue-400"
          />

          <QuickActionCard
            to="/jobs"
            title="Add Job Description"
            description="Save a role you want to compare against."
            icon={Briefcase}
            iconClassName="bg-purple-600/15 text-purple-400"
          />

          <QuickActionCard
            to="/analysis"
            title="Run AI Analysis"
            description="Generate match scores and personalized feedback."
            icon={Sparkles}
            iconClassName="bg-emerald-600/15 text-emerald-400"
          />

          <QuickActionCard
            to="/saved-jobs"
            title="Review Saved Jobs"
            description="Return to opportunities you plan to apply for."
            icon={BookmarkCheck}
            iconClassName="bg-amber-600/15 text-amber-400"
          />
        </div>
      </section>
    </div>
  );
}

interface ScoreOverviewCardProps {
  title: string;
  score: number;
  description: string;
  insight: string;
  icon: typeof Target;
  variant: "green" | "blue";
}

function ScoreOverviewCard({
  title,
  score,
  description,
  insight,
  icon: Icon,
  variant,
}: ScoreOverviewCardProps) {
  const styles =
    variant === "green"
      ? {
          border: "border-emerald-900/40",
          background:
            "bg-gradient-to-br from-emerald-950/30 to-slate-900/70",
          iconBackground: "bg-emerald-500/15",
          icon: "text-emerald-400",
          value: "text-emerald-300",
          progress: "bg-emerald-500",
          insightBackground: "bg-emerald-950/30",
          insightBorder: "border-emerald-900/40",
          insightText: "text-emerald-300",
        }
      : {
          border: "border-blue-900/40",
          background:
            "bg-gradient-to-br from-blue-950/30 to-slate-900/70",
          iconBackground: "bg-blue-500/15",
          icon: "text-blue-400",
          value: "text-blue-300",
          progress: "bg-blue-500",
          insightBackground: "bg-blue-950/30",
          insightBorder: "border-blue-900/40",
          insightText: "text-blue-300",
        };

  return (
    <article
      className={`rounded-2xl border p-6 ${styles.border} ${styles.background}`}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-slate-400">
            {title}
          </p>

          <p className={`mt-2 text-4xl font-bold ${styles.value}`}>
            {score.toFixed(1)}%
          </p>
        </div>

        <div className={`rounded-xl p-3 ${styles.iconBackground}`}>
          <Icon className={`h-6 w-6 ${styles.icon}`} />
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-400">
        {description}
      </p>

      <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-700 ${styles.progress}`}
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="mt-3 flex justify-between text-xs text-slate-500">
        <span>0%</span>
        <span>100%</span>
      </div>

      <div
        className={`mt-5 rounded-xl border p-4 ${styles.insightBackground} ${styles.insightBorder}`}
      >
        <p className={`text-sm font-medium ${styles.insightText}`}>
          {insight}
        </p>
      </div>
    </article>
  );
}

interface QuickActionCardProps {
  to: string;
  title: string;
  description: string;
  icon: typeof FileText;
  iconClassName: string;
}

function QuickActionCard({
  to,
  title,
  description,
  icon: Icon,
  iconClassName,
}: QuickActionCardProps) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-200 hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900 hover:shadow-xl hover:shadow-slate-950/40"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className={`rounded-xl p-3 ${iconClassName}`}>
          <Icon className="h-5 w-5" />
        </div>

        <ArrowRight className="h-4 w-4 text-slate-500 transition duration-200 group-hover:translate-x-1 group-hover:text-white" />
      </div>

      <h3 className="font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-400">
        {description}
      </p>
    </Link>
  );
}

function getMatchScoreInsight(score: number) {
  if (score >= 80) {
    return "Strong overall alignment with your selected opportunities.";
  }

  if (score >= 60) {
    return "Good foundation with room to improve role-specific alignment.";
  }

  if (score > 0) {
    return "Focus on missing skills and tailoring each resume more closely.";
  }

  return "Run your first analysis to generate a match score.";
}

function getAtsScoreInsight(score: number) {
  if (score >= 80) {
    return "Your resumes are generally well prepared for ATS screening.";
  }

  if (score >= 60) {
    return "Your resumes are readable, but keywords and structure can improve.";
  }

  if (score > 0) {
    return "Review formatting, section structure, and job-specific keywords.";
  }

  return "Run your first analysis to generate an ATS score.";
}

export default DashboardPage;