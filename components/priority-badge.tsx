import { cn } from "@/lib/utils"

function getPriorityInfo(score: number) {
  if (score >= 80) return { label: "Critical", className: "bg-red-100 text-red-800 border-red-200" }
  if (score >= 60) return { label: "High", className: "bg-orange-100 text-orange-800 border-orange-200" }
  if (score >= 40) return { label: "Medium", className: "bg-amber-100 text-amber-800 border-amber-200" }
  return { label: "Low", className: "bg-emerald-100 text-emerald-800 border-emerald-200" }
}

export function PriorityBadge({ score }: { score: number }) {
  const info = getPriorityInfo(score)
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold",
        info.className
      )}
    >
      <span className="tabular-nums">{score}</span>
      <span className="sr-only">{" "}</span>
      <span className="hidden sm:inline">&middot; {info.label}</span>
    </span>
  )
}
