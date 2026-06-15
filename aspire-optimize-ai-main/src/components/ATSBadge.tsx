import { cn } from "@/lib/utils";

export function ATSBadge({ score }: { score: number | null }) {
  if (score === null || score === undefined) return null;
  const tone =
    score >= 80
      ? "bg-[oklch(0.62_0.16_150/_0.15)] text-[oklch(0.40_0.12_150)] border-[oklch(0.62_0.16_150/_0.35)]"
      : score >= 60
        ? "bg-[oklch(0.78_0.15_75/_0.18)] text-[oklch(0.45_0.13_75)] border-[oklch(0.78_0.15_75/_0.4)]"
        : "bg-[oklch(0.58_0.22_25/_0.12)] text-[oklch(0.50_0.20_25)] border-[oklch(0.58_0.22_25/_0.35)]";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        tone,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      ATS match {score}
    </span>
  );
}
