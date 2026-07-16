import { FormEvent, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Lightbulb,
  MessageSquareText,
  Sparkles,
  Target,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import DeleteConfirmationDialog from "@/components/DeleteConfirmationDialog";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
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

  const {
    data: analyses = [],
    isLoading,
    isError,
  } = useAnalyses();

  const { data: resumes = [] } = useResumes();
  const { data: jobs = [] } = useJobDescriptions();

  const createMutation = useCreateAnalysis();
  const deleteMutation = useDeleteAnalysis();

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

  async function handleCopyCoverLetter(coverLetter: string) {
    try {
      await navigator.clipboard.writeText(coverLetter);
      toast.success("Cover letter copied to clipboard.");
    } catch {
      toast.error("Failed to copy cover letter.");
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

      <div className="space-y-8">
        {analyses.map((analysis) => {
          const matchScore = Math.min(
            Math.max(analysis.match_score, 0),
            100
          );

          const atsScore = Math.min(
            Math.max(analysis.ats_score, 0),
            100
          );

          return (
            <article
              key={analysis.id}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60"
            >
              <div className="flex flex-col gap-4 border-b border-slate-800 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="rounded-xl bg-blue-600/15 p-3">
                      <Sparkles className="h-5 w-5 text-blue-400" />
                    </div>

                    <div>
                      <h2 className="text-lg font-semibold text-white">
                        Analysis #{analysis.id}
                      </h2>

                      <p className="text-sm text-slate-400">
                        Resume {analysis.resume_id} • Job{" "}
                        {analysis.job_description_id}
                      </p>
                    </div>
                  </div>
                </div>

                <DeleteConfirmationDialog
                  title="Delete AI analysis?"
                  description={`This will permanently delete Analysis #${analysis.id}. Its scores, feedback, interview questions, and cover letter will be removed. This action cannot be undone.`}
                  onConfirm={() => handleDelete(analysis.id)}
                  trigger={
                    <Button
                      type="button"
                      size="icon"
                      className="bg-red-600 text-white hover:bg-red-700"
                      disabled={deleteMutation.isPending}
                      aria-label={`Delete analysis ${analysis.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  }
                />
              </div>

              <div className="grid gap-6 p-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-emerald-900/40 bg-emerald-950/20 p-6">
                  <div className="mb-6 flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-emerald-300">
                        Match Score
                      </p>

                      <p className="mt-2 text-4xl font-bold text-white">
                        {matchScore}%
                      </p>
                    </div>

                    <div className="rounded-xl bg-emerald-500/15 p-3">
                      <Target className="h-6 w-6 text-emerald-400" />
                    </div>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${matchScore}%` }}
                    />
                  </div>

                  <p className="mt-3 text-xs text-slate-400">
                    Resume-to-job compatibility
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-900/40 bg-blue-950/20 p-6">
                  <div className="mb-6 flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-300">
                        ATS Score
                      </p>

                      <p className="mt-2 text-4xl font-bold text-white">
                        {atsScore}%
                      </p>
                    </div>

                    <div className="rounded-xl bg-blue-500/15 p-3">
                      <CheckCircle2 className="h-6 w-6 text-blue-400" />
                    </div>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-500"
                      style={{ width: `${atsScore}%` }}
                    />
                  </div>

                  <p className="mt-3 text-xs text-slate-400">
                    Applicant tracking readiness
                  </p>
                </div>
              </div>

              <div className="grid gap-6 px-6 pb-6 xl:grid-cols-2">
                <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />

                    <h3 className="font-semibold text-white">
                      Strengths
                    </h3>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {analysis.strengths}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />

                    <h3 className="font-semibold text-white">
                      Missing Skills
                    </h3>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {analysis.missing_skills}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400" />

                    <h3 className="font-semibold text-white">
                      Weaknesses
                    </h3>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {analysis.weaknesses}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <Lightbulb className="h-5 w-5 text-yellow-400" />

                    <h3 className="font-semibold text-white">
                      Learning Roadmap
                    </h3>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {analysis.learning_roadmap}
                  </p>
                </section>
              </div>

              <div className="space-y-6 px-6 pb-6">
                <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <MessageSquareText className="h-5 w-5 text-purple-400" />

                    <h3 className="font-semibold text-white">
                      Interview Questions
                    </h3>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {analysis.interview_questions}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <FileTextIcon />

                      <h3 className="font-semibold text-white">
                        Cover Letter
                      </h3>
                    </div>

                    <Button
                      type="button"
                      className="bg-slate-800 text-white hover:bg-slate-700"
                      onClick={() =>
                        handleCopyCoverLetter(analysis.cover_letter)
                      }
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {analysis.cover_letter}
                  </p>
                </section>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function FileTextIcon() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800">
      <MessageSquareText className="h-4 w-4 text-slate-300" />
    </div>
  );
}

export default AnalysisPage;