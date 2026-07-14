import { FormEvent, useState } from "react";
import { Sparkles, Trash2 } from "lucide-react";

import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useAnalyses,
  useCreateAnalysis,
  useDeleteAnalysis,
} from "@/hooks/useAnalyses";

function AnalysisPage() {
  const [resumeId, setResumeId] = useState("");
  const [jobDescriptionId, setJobDescriptionId] = useState("");

  const {
    data: analyses = [],
    isLoading,
    isError,
  } = useAnalyses();

  const createMutation = useCreateAnalysis();
  const deleteMutation = useDeleteAnalysis();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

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
        <Input
          type="number"
          placeholder="Resume ID"
          value={resumeId}
          onChange={(e) => setResumeId(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Job Description ID"
          value={jobDescriptionId}
          onChange={(e) => setJobDescriptionId(e.target.value)}
        />

        <Button type="submit" disabled={createMutation.isPending}>
          {createMutation.isPending
            ? "Analyzing..."
            : "Run AI Analysis"}
        </Button>
      </form>

      {isLoading && (
        <p className="text-slate-400">Loading analyses...</p>
      )}

      {isError && (
        <p className="text-red-400">Failed to load analyses.</p>
      )}

      {!isLoading && analyses.length === 0 && (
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
                  Resume {analysis.resume_id} • Job {analysis.job_description_id}
                </p>
              </div>

              <Button
                size="icon"
                variant="outline"
                onClick={() => deleteMutation.mutate(analysis.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Match Score</p>
                <p className="text-3xl font-bold text-green-400">
                  {analysis.match_score}%
                </p>
              </div>

              <div className="rounded-lg bg-slate-950 p-4">
                <p className="text-sm text-slate-400">ATS Score</p>
                <p className="text-3xl font-bold text-blue-400">
                  {analysis.ats_score}%
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-semibold text-white">Missing Skills</h4>
                <p className="text-slate-300">
                  {analysis.missing_skills}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">Strengths</h4>
                <p className="text-slate-300">
                  {analysis.strengths}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">Weaknesses</h4>
                <p className="text-slate-300">
                  {analysis.weaknesses}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Learning Roadmap
                </h4>
                <p className="text-slate-300">
                  {analysis.learning_roadmap}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Interview Questions
                </h4>
                <p className="text-slate-300">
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