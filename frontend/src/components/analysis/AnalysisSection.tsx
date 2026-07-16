import type { LucideIcon } from "lucide-react";

interface AnalysisSectionProps {
  title: string;
  content: string;
  icon: LucideIcon;
  iconClassName: string;
}

function AnalysisSection({
  title,
  content,
  icon: Icon,
  iconClassName,
}: AnalysisSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
      <div className="mb-4 flex items-center gap-3">
        <Icon className={`h-5 w-5 ${iconClassName}`} />

        <h3 className="font-semibold text-white">
          {title}
        </h3>
      </div>

      <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
        {content}
      </p>
    </section>
  );
}

export default AnalysisSection;