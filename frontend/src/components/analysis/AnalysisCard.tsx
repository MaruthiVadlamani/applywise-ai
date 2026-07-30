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
import AnalysisSection from "@/components/analysis/AnalysisSection";
import ScoreCard from "@/components/analysis/ScoreCard";
import { Button } from "@/components/ui/button";
import type { Analysis } from "@/services/analysis";

interface AnalysisCardProps {
  analysis: Analysis;
  resumeName: string;
  jobTitle: string;
  companyName: string;
  onDelete: (analysisId: number) => Promise<void>;
  isDeleting: boolean;
}

function AnalysisCard({
  analysis,
  resumeName,
  jobTitle,
  companyName,
  onDelete,
  isDeleting,
}: AnalysisCardProps) {
  async function handleCopyCoverLetter() {
    try {
      await navigator.clipboard.writeText(analysis.cover_letter);
      toast.success("Cover letter copied to clipboard.");
    } catch {
      toast.error("Failed to copy cover letter.");
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
      <div className="flex flex-col gap-4 border-b border-slate-800 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-600/15 p-3">
            <Sparkles className="h-5 w-5 text-blue-400" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Analysis #{analysis.id}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {resumeName}
            </p>

            <p className="mt-1 text-sm text-slate-300">
              {jobTitle}{" "}
              <span className="text-slate-500">at</span>{" "}
              {companyName}
            </p>
          </div>
        </div>

        <DeleteConfirmationDialog
          title="Delete AI analysis?"
          description={`This will permanently delete Analysis #${analysis.id}. Its scores, feedback, interview questions, and cover letter will be removed. This action cannot be undone.`}
          onConfirm={() => onDelete(analysis.id)}
          trigger={
            <Button
              type="button"
              size="icon"
              className="bg-red-600 text-white hover:bg-red-700"
              disabled={isDeleting}
              aria-label={`Delete analysis ${analysis.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          }
        />
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-2">
        <ScoreCard
          title="Match Score"
          score={analysis.match_score}
          description="Resume-to-job compatibility"
          icon={Target}
          variant="green"
        />

        <ScoreCard
          title="ATS Score"
          score={analysis.ats_score}
          description="Applicant tracking readiness"
          icon={CheckCircle2}
          variant="blue"
        />
      </div>

      <div className="grid gap-6 px-6 pb-6 xl:grid-cols-2">
        <AnalysisSection
          title="Strengths"
          content={analysis.strengths}
          icon={CheckCircle2}
          iconClassName="text-emerald-400"
        />

        <AnalysisSection
          title="Missing Skills"
          content={analysis.missing_skills}
          icon={AlertTriangle}
          iconClassName="text-amber-400"
        />

        <AnalysisSection
          title="Weaknesses"
          content={analysis.weaknesses}
          icon={AlertTriangle}
          iconClassName="text-red-400"
        />

        <AnalysisSection
          title="Learning Roadmap"
          content={analysis.learning_roadmap}
          icon={Lightbulb}
          iconClassName="text-yellow-400"
        />
      </div>

      <div className="space-y-6 px-6 pb-6">
        <AnalysisSection
          title="Interview Questions"
          content={analysis.interview_questions}
          icon={MessageSquareText}
          iconClassName="text-purple-400"
        />

        <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800">
                <MessageSquareText className="h-4 w-4 text-slate-300" />
              </div>

              <h3 className="font-semibold text-white">
                Cover Letter
              </h3>
            </div>

            <Button
              type="button"
              className="bg-slate-800 text-white hover:bg-slate-700"
              onClick={handleCopyCoverLetter}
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
}

export default AnalysisCard;