import { FormEvent, useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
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

  const { data: resumes = [] } = useResumes();
  const { data: jobs = [] } = useJobDescriptions();

  const createMutation = useCreateAnalysis();
  const deleteMutation = useDeleteAnalysis();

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
      toast.error("Analysis failed. Please try again.");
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

  return (
    <div className="space-y-8">
      <PageHeader
        title="AI Analysis"
        description="Compare your resume against a job description and receive personalized AI feedback."
      />

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <div className="mb-6">
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-xl bg-blue-600/15 p-3">
              <Sparkles className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Run a new analysis
              </h2>

              <p className="text-sm text-slate-400">
                Select a resume and job description to generate your results.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Resume
            </label>

            <Select value={resumeId} onValueChange={setResumeId}>
              <SelectTrigger className="w-full border-slate-700 bg-slate-950 text-white">
                <SelectValue placeholder="Select a resume" />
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
            >
              <SelectTrigger className="w-full border-slate-700 bg-slate-950 text-white">
                <SelectValue placeholder="Select a job description" />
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

        <Button
          type="submit"
          className="mt-6 bg-blue-600 text-white hover:bg-blue-700"
          disabled={
            !resumeId ||
            !jobDescriptionId ||
            createMutation.isPending
          }
        >
          <Sparkles className="mr-2 h-4 w-4" />

          {createMutation.isPending
            ? "Analyzing..."
            : "Run AI Analysis"}
        </Button>
      </form>

      {!isLoading && !isError && analyses.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

            <Input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by resume, job, company, or analysis ID..."
              aria-label="Search analyses"
              className="border-slate-700 bg-slate-950 pl-10 text-white placeholder:text-slate-500"
            />
          </div>

          {searchTerm.trim() && (
            <p className="mt-3 text-sm text-slate-400">
              {filteredAnalyses.length}{" "}
              {filteredAnalyses.length === 1 ? "result" : "results"} found
            </p>
          )}
        </div>
      )}

      {isLoading && (
        <div className="space-y-6">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl bg-slate-900"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6">
          <p className="font-medium text-red-300">
            Failed to load analyses.
          </p>

          <p className="mt-1 text-sm text-red-400">
            Check that the backend server is running and refresh the page.
          </p>
        </div>
      )}

      {!isLoading && !isError && analyses.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
            <Sparkles className="h-7 w-7 text-slate-400" />
          </div>

          <p className="text-lg font-semibold text-white">
            No analyses yet
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Select a resume and job description above to generate your first
            AI-powered analysis.
          </p>
        </div>
      )}

      {!isLoading &&
        !isError &&
        analyses.length > 0 &&
        filteredAnalyses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-500" />

            <p className="mt-4 text-lg font-semibold text-white">
              No matching analyses
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Try searching with another resume, job, company, or analysis ID.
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

export default AnalysisPage;