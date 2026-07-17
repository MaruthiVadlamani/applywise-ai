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

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progressOffset =
    circumference - (normalizedScore / 100) * circumference;

  const scoreStyles =
    normalizedScore >= 70
      ? {
          ring: "stroke-emerald-500",
          score: "text-emerald-400",
          badge:
            "border-emerald-800/60 bg-emerald-500/10 text-emerald-300",
          status: "Strong",
        }
      : normalizedScore >= 50
        ? {
            ring: "stroke-amber-500",
            score: "text-amber-400",
            badge:
              "border-amber-800/60 bg-amber-500/10 text-amber-300",
            status: "Moderate",
          }
        : {
            ring: "stroke-red-500",
            score: "text-red-400",
            badge:
              "border-red-800/60 bg-red-500/10 text-red-300",
            status: "Needs improvement",
          };

  const variantStyles =
    variant === "green"
      ? {
          container:
            "border-emerald-900/40 bg-gradient-to-br from-emerald-950/30 to-slate-950/40",
          label: "text-emerald-300",
          iconBackground: "bg-emerald-500/15",
          icon: "text-emerald-400",
        }
      : {
          container:
            "border-blue-900/40 bg-gradient-to-br from-blue-950/30 to-slate-950/40",
          label: "text-blue-300",
          iconBackground: "bg-blue-500/15",
          icon: "text-blue-400",
        };

  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${variantStyles.container}`}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div
              className={`rounded-xl p-3 ${variantStyles.iconBackground}`}
            >
              <Icon className={`h-5 w-5 ${variantStyles.icon}`} />
            </div>

            <div>
              <p
                className={`text-sm font-semibold ${variantStyles.label}`}
              >
                {title}
              </p>

              <p className="mt-1 text-sm text-slate-400">
                {description}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${scoreStyles.badge}`}
            >
              {scoreStyles.status}
            </span>
          </div>
        </div>

        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 128 128"
            role="img"
            aria-label={`${title}: ${normalizedScore}%`}
          >
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              strokeWidth="10"
              className="stroke-slate-800"
            />

            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={progressOffset}
              className={`transition-all duration-1000 ease-out ${scoreStyles.ring}`}
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <span
              className={`text-3xl font-bold ${scoreStyles.score}`}
            >
              {normalizedScore}%
            </span>

            <span className="mt-1 text-xs text-slate-500">
              Score
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScoreCard;