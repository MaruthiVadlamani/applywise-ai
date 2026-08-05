import { FormEvent, useMemo, useState } from "react";
import {
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { toast } from "sonner";

import AnalysisCard from "@/components/analysis/AnalysisCard";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useAnalyses,
  useCreateAnalysis,
  useDeleteAnalysis,
} from "@/hooks/useAnalyses";
import { useJobDescriptions } from "@/hooks/useJobDescriptions";
import { useResumes } from "@/hooks/useResumes";

function AnalysisPage() {
  const [resumeId, setResumeId] = useState("");
  const [jobDescriptionId, setJobDescriptionId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: analyses = [],
    isLoading,
    isError,
  } = useAnalyses();

  const {
    data: resumes = [],
    isLoading: resumesLoading,
  } = useResumes();

  const {
    data: jobs = [],
    isLoading: jobsLoading,
  } = useJobDescriptions();

  const createMutation = useCreateAnalysis();
  const deleteMutation = useDeleteAnalysis();

  const selectedResume = resumes.find(
    (resume) => String(resume.id) === resumeId
  );

  const selectedJob = jobs.find(
    (job) => String(job.id) === jobDescriptionId
  );

  const filteredAnalyses = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return analyses;
    }

    return analyses.filter((analysis) => {
      const resume = resumes.find(
        (item) => item.id === analysis.resume_id
      );

      const job = jobs.find(
        (item) => item.id === analysis.job_description_id
      );

      const searchableValues = [
        String(analysis.id),
        `analysis ${analysis.id}`,
        `analysis #${analysis.id}`,
        resume?.filename ?? "",
        job?.job_title ?? "",
        job?.company_name ?? "",
      ];

      return searchableValues.some((value) =>
        value.toLowerCase().includes(normalizedSearchTerm)
      );
    });
  }, [analyses, jobs, resumes, searchTerm]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!resumeId || !jobDescriptionId) {
      toast.error("Select both a resume and job description.");
      return;
    }

    try {
      await createMutation.mutateAsync({
        resume_id: Number(resumeId),
        job_description_id: Number(jobDescriptionId),
      });

      toast.success("AI analysis completed successfully.");

      setResumeId("");
      setJobDescriptionId("");
    } catch {
      toast.error(
        "Analysis failed. Please check your connection and try again."
      );
    }
  }

  async function handleDelete(analysisId: number) {
    try {
      await deleteMutation.mutateAsync(analysisId);
      toast.success("Analysis deleted successfully.");
    } catch {
      toast.error("Failed to delete analysis.");
    }
  }

  const canRunAnalysis =
    Boolean(resumeId) &&
    Boolean(jobDescriptionId) &&
    !createMutation.isPending;

  const selectorsLoading = resumesLoading || jobsLoading;

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <PageHeader
          title="AI Analysis"
          description="Compare a resume against a target role and receive personalized application feedback."
        />

        {!isLoading && !isError && analyses.length > 0 && (
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-900/50 bg-purple-950/30 px-4 py-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4" />
            {analyses.length}{" "}
            {analyses.length === 1 ? "analysis" : "analyses"} completed
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-purple-900/40 bg-gradient-to-br from-purple-950/30 via-slate-900/70 to-slate-950"
      >
        <div className="border-b border-slate-800 p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-purple-600/15 p-3">
              <Sparkles className="h-5 w-5 text-purple-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Run a new AI analysis
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Select one uploaded resume and one target role to generate
                match scores, ATS feedback, missing skills, interview
                questions, and a cover letter.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-7">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Resume
              </label>

              <Select
                value={resumeId}
                onValueChange={setResumeId}
                disabled={resumesLoading || resumes.length === 0}
              >
                <SelectTrigger className="h-12 w-full border-slate-700 bg-slate-950 text-white">
                  <SelectValue
                    placeholder={
                      resumesLoading
                        ? "Loading resumes..."
                        : resumes.length === 0
                          ? "Upload a resume first"
                          : "Select a resume"
                    }
                  />
                </SelectTrigger>

                <SelectContent>
                  {resumes.map((resume) => (
                    <SelectItem
                      key={resume.id}
                      value={String(resume.id)}
                    >
                      {resume.filename || `Resume #${resume.id}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Job description
              </label>

              <Select
                value={jobDescriptionId}
                onValueChange={setJobDescriptionId}
                disabled={jobsLoading || jobs.length === 0}
              >
                <SelectTrigger className="h-12 w-full border-slate-700 bg-slate-950 text-white">
                  <SelectValue
                    placeholder={
                      jobsLoading
                        ? "Loading job descriptions..."
                        : jobs.length === 0
                          ? "Add a job description first"
                          : "Select a job description"
                    }
                  />
                </SelectTrigger>

                <SelectContent>
                  {jobs.map((job) => (
                    <SelectItem
                      key={job.id}
                      value={String(job.id)}
                    >
                      {job.job_title} — {job.company_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {(selectedResume || selectedJob) && (
            <div className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-950/50 p-5 md:grid-cols-2">
              <SelectionPreview
                title="Selected resume"
                value={
                  selectedResume?.filename ??
                  "Choose a resume to continue"
                }
                icon={FileText}
                active={Boolean(selectedResume)}
              />

              <SelectionPreview
                title="Target opportunity"
                value={
                  selectedJob
                    ? `${selectedJob.job_title} at ${selectedJob.company_name}`
                    : "Choose a job description to continue"
                }
                icon={Target}
                active={Boolean(selectedJob)}
              />
            </div>
          )}

          <div className="flex flex-col gap-4 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs leading-5 text-slate-500">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              Results are saved automatically to your account.
            </div>

            <Button
              type="submit"
              className="h-11 bg-purple-600 px-6 text-white shadow-lg shadow-purple-950/30 hover:bg-purple-700"
              disabled={!canRunAnalysis || selectorsLoading}
            >
              <Sparkles className="mr-2 h-4 w-4" />

              {createMutation.isPending
                ? "Analyzing your application..."
                : "Run AI Analysis"}
            </Button>
          </div>

          {createMutation.isPending && (
            <div className="rounded-xl border border-purple-900/50 bg-purple-950/30 p-4">
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-purple-400 border-t-transparent" />

                <div>
                  <p className="text-sm font-medium text-purple-200">
                    Generating your analysis
                  </p>

                  <p className="mt-1 text-xs text-purple-300/70">
                    This may take several seconds while the AI reviews your
                    resume and target role.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>

      {!isLoading && !isError && analyses.length > 0 && (
        <section>
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Analysis history
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Review previously generated application insights.
              </p>
            </div>

            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

              <Input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search resume, role, company, or analysis ID..."
                aria-label="Search analyses"
                className="h-11 border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          {searchTerm.trim() && (
            <p className="mb-5 text-sm text-slate-400">
              {filteredAnalyses.length}{" "}
              {filteredAnalyses.length === 1 ? "result" : "results"} found
            </p>
          )}
        </section>
      )}

      {isLoading && (
        <div className="space-y-6">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60"
            >
              <div className="h-28 animate-pulse border-b border-slate-800 bg-slate-900" />

              <div className="grid gap-6 p-6 lg:grid-cols-2">
                <div className="h-48 animate-pulse rounded-2xl bg-slate-900" />
                <div className="h-48 animate-pulse rounded-2xl bg-slate-900" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-red-900/50 bg-red-950/30 p-7">
          <p className="font-semibold text-red-300">
            Failed to load analyses.
          </p>

          <p className="mt-2 text-sm leading-6 text-red-400">
            Refresh the page. The backend may be waking up after a period of
            inactivity.
          </p>
        </div>
      )}

      {!isLoading && !isError && analyses.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600/15">
            <Sparkles className="h-8 w-8 text-purple-400" />
          </div>

          <p className="text-lg font-semibold text-white">
            No analyses generated yet
          </p>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-400">
            Select a resume and target role above to generate match scores,
            ATS feedback, missing skills, interview questions, and a cover
            letter.
          </p>
        </div>
      )}

      {!isLoading &&
        !isError &&
        analyses.length > 0 &&
        filteredAnalyses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">
              <Search className="h-8 w-8 text-slate-400" />
            </div>

            <p className="text-lg font-semibold text-white">
              No matching analyses
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Try searching with another resume, role, company, or analysis
              ID.
            </p>
          </div>
        )}

      {!isLoading && !isError && filteredAnalyses.length > 0 && (
        <div className="space-y-8">
          {filteredAnalyses.map((analysis) => {
            const resume = resumes.find(
              (item) => item.id === analysis.resume_id
            );

            const job = jobs.find(
              (item) => item.id === analysis.job_description_id
            );

            return (
              <AnalysisCard
                key={analysis.id}
                analysis={analysis}
                resumeName={
                  resume?.filename ?? `Resume #${analysis.resume_id}`
                }
                jobTitle={
                  job?.job_title ??
                  `Job Description #${analysis.job_description_id}`
                }
                companyName={job?.company_name ?? "Unknown company"}
                onDelete={handleDelete}
                isDeleting={deleteMutation.isPending}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface SelectionPreviewProps {
  title: string;
  value: string;
  icon: typeof FileText;
  active: boolean;
}

function SelectionPreview({
  title,
  value,
  icon: Icon,
  active,
}: SelectionPreviewProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        className={`rounded-xl p-3 ${
          active
            ? "bg-purple-600/15 text-purple-400"
            : "bg-slate-800 text-slate-500"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {title}
        </p>

        <p
          className={`mt-1 truncate text-sm font-medium ${
            active ? "text-white" : "text-slate-500"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default AnalysisPage;