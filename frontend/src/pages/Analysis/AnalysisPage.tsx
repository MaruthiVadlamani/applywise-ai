import { FormEvent, useState } from "react";
import { Sparkles, Trash2 } from "lucide-react";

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

    await createMutation.mutateAsync({
      resume_id: Number(resumeId),
      job_description_id: Number(jobDescriptionId),
    });

    setResumeId("");
    setJobDescriptionId("");
  }

  return (
    <div>
      <PageHeader
        title="AI Analysis"
        description="Compare your resume against a job description using AI."
      />

      <form
        onSubmit={handleSubmit}
        className="mb-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <Select value={resumeId} onValueChange={setResumeId}>
          <SelectTrigger className="w-full">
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

        <Select
          value={jobDescriptionId}
          onValueChange={setJobDescriptionId}
        >
          <SelectTrigger className="w-full">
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

        {createMutation.isError && (
          <p className="text-sm text-red-400">
            Analysis failed. Please try again.
          </p>
        )}

        <Button
          type="submit"
          disabled={
            !resumeId ||
            !jobDescriptionId ||
            createMutation.isPending
          }
        >
          {createMutation.isPending
            ? "Analyzing..."
            : "Run AI Analysis"}
        </Button>
      </form>

      {isLoading && (
        <p className="text-slate-400">Loading analyses...</p>
      )}

      {isError && (
        <p className="text-red-400">
          Failed to load analyses.
        </p>
      )}

      {!isLoading && !isError && analyses.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
          <Sparkles className="mx-auto mb-3 h-10 w-10 text-slate-500" />

          <p className="font-medium text-white">
            No analyses yet
          </p>
        </div>
      )}

      <div className="space-y-6">
        {analyses.map((analysis) => (
          <div
            key={analysis.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">
                  Analysis #{analysis.id}
                </h3>

                <p className="text-sm text-slate-400">
                  Resume {analysis.resume_id} • Job{" "}
                  {analysis.job_description_id}
                </p>
              </div>

              <Button
                size="icon"
                variant="outline"
                onClick={() =>
                  deleteMutation.mutate(analysis.id)
                }
                disabled={deleteMutation.isPending}
                aria-label={`Delete analysis ${analysis.id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-950 p-4">
                <p className="text-sm text-slate-400">
                  Match Score
                </p>

                <p className="text-3xl font-bold text-green-400">
                  {analysis.match_score}%
                </p>
              </div>

              <div className="rounded-lg bg-slate-950 p-4">
                <p className="text-sm text-slate-400">
                  ATS Score
                </p>

                <p className="text-3xl font-bold text-blue-400">
                  {analysis.ats_score}%
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-semibold text-white">
                  Missing Skills
                </h4>

                <p className="whitespace-pre-wrap text-slate-300">
                  {analysis.missing_skills}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Strengths
                </h4>

                <p className="whitespace-pre-wrap text-slate-300">
                  {analysis.strengths}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Weaknesses
                </h4>

                <p className="whitespace-pre-wrap text-slate-300">
                  {analysis.weaknesses}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Learning Roadmap
                </h4>

                <p className="whitespace-pre-wrap text-slate-300">
                  {analysis.learning_roadmap}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Interview Questions
                </h4>

                <p className="whitespace-pre-wrap text-slate-300">
                  {analysis.interview_questions}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Cover Letter
                </h4>

                <p className="whitespace-pre-wrap text-slate-300">
                  {analysis.cover_letter}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnalysisPage;