import type { LucideIcon } from "lucide-react";

interface ScoreCardProps {
  title: string;
  score: number;
  description: string;
  icon: LucideIcon;
  variant: "green" | "blue";
}

function ScoreCard({
  title,
  score,
  description,
  icon: Icon,
  variant,
}: ScoreCardProps) {
  const normalizedScore = Math.min(Math.max(score, 0), 100);

  const styles =
    variant === "green"
      ? {
          container:
            "border-emerald-900/40 bg-emerald-950/20",
          label: "text-emerald-300",
          iconBackground: "bg-emerald-500/15",
          icon: "text-emerald-400",
          progress: "bg-emerald-500",
        }
      : {
          container: "border-blue-900/40 bg-blue-950/20",
          label: "text-blue-300",
          iconBackground: "bg-blue-500/15",
          icon: "text-blue-400",
          progress: "bg-blue-500",
        };

  return (
    <div
      className={`rounded-2xl border p-6 ${styles.container}`}
    >
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className={`text-sm font-medium ${styles.label}`}>
            {title}
          </p>

          <p className="mt-2 text-4xl font-bold text-white">
            {normalizedScore}%
          </p>
        </div>

        <div
          className={`rounded-xl p-3 ${styles.iconBackground}`}
        >
          <Icon className={`h-6 w-6 ${styles.icon}`} />
        </div>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${styles.progress}`}
          style={{ width: `${normalizedScore}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default ScoreCard;