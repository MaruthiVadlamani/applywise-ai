import {
  ArrowRight,
  BarChart3,
  BookmarkCheck,
  Briefcase,
  FileText,
  Sparkles,
  Target,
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
      <div className="space-y-6">
        <div className="h-20 animate-pulse rounded-xl bg-slate-900" />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-xl bg-slate-900"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6">
        <p className="font-medium text-red-300">
          Failed to load dashboard data.
        </p>

        <p className="mt-1 text-sm text-red-400">
          Check that the backend server is running, then refresh the page.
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <PageHeader
          title={`Welcome back${
            user?.full_name
              ? `, ${user.full_name.split(" ")[0]}`
              : ""
          }`}
          description="Manage your resumes, job opportunities, and AI-powered application insights."
        />

        <div className="flex flex-wrap gap-3">
          <Button
            asChild
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <Link to="/resumes">
              <Upload className="mr-2 h-4 w-4" />
              Upload Resume
            </Link>
          </Button>

          <Button
            asChild
            className="bg-slate-800 text-white hover:bg-slate-700"
          >
            <Link to="/analysis">
              <Sparkles className="mr-2 h-4 w-4" />
              Run Analysis
            </Link>
          </Button>
        </div>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Workspace Overview
            </h2>

            <p className="text-sm text-slate-400">
              A snapshot of your application preparation activity.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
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

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-400">
                Average Match Score
              </p>

              <p className="mt-2 text-4xl font-bold text-white">
                {matchScore.toFixed(1)}%
              </p>
            </div>

            <div className="rounded-lg bg-slate-800 p-3">
              <Target className="h-6 w-6 text-slate-300" />
            </div>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${matchScore}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-xs text-slate-500">
            <span>0%</span>
            <span>Resume-to-job compatibility</span>
            <span>100%</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-400">
                Average ATS Score
              </p>

              <p className="mt-2 text-4xl font-bold text-white">
                {atsScore.toFixed(1)}%
              </p>
            </div>

            <div className="rounded-lg bg-slate-800 p-3">
              <BarChart3 className="h-6 w-6 text-slate-300" />
            </div>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${atsScore}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-xs text-slate-500">
            <span>0%</span>
            <span>Applicant tracking readiness</span>
            <span>100%</span>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-white">
            Quick Actions
          </h2>

          <p className="text-sm text-slate-400">
            Continue building and improving your applications.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Link
            to="/resumes"
            className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 hover:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-lg bg-slate-800 p-3">
                <FileText className="h-5 w-5 text-slate-300" />
              </div>

              <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
            </div>

            <h3 className="font-semibold text-white">Manage Resumes</h3>

            <p className="mt-1 text-sm text-slate-400">
              Upload, review, or remove your resume files.
            </p>
          </Link>

          <Link
            to="/jobs"
            className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 hover:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-lg bg-slate-800 p-3">
                <Briefcase className="h-5 w-5 text-slate-300" />
              </div>

              <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
            </div>

            <h3 className="font-semibold text-white">
              Add Job Description
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Save a role that you want to compare against.
            </p>
          </Link>

          <Link
            to="/analysis"
            className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 hover:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-lg bg-slate-800 p-3">
                <Sparkles className="h-5 w-5 text-slate-300" />
              </div>

              <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
            </div>

            <h3 className="font-semibold text-white">
              Run AI Analysis
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Generate match scores and personalized feedback.
            </p>
          </Link>

          <Link
            to="/saved-jobs"
            className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700 hover:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-lg bg-slate-800 p-3">
                <BookmarkCheck className="h-5 w-5 text-slate-300" />
              </div>

              <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
            </div>

            <h3 className="font-semibold text-white">Saved Jobs</h3>

            <p className="mt-1 text-sm text-slate-400">
              Review opportunities you plan to apply for.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;