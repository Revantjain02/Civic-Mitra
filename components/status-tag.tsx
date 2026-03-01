import { cn } from "@/lib/utils"
import type { IssueStatus } from "@/lib/mock-data"

const statusConfig: Record<IssueStatus, { label: string; className: string }> = {
  pending: {
    label: "Pending",
    className: "bg-amber-100 text-amber-800 border-amber-200",
  },
  "in-progress": {
    label: "In Progress",
    className: "bg-sky-100 text-sky-800 border-sky-200",
  },
  resolved: {
    label: "Resolved",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
}

export function StatusTag({ status }: { status: IssueStatus }) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        config.className
      )}
    >
      {config.label}
    </span>
  )
}
