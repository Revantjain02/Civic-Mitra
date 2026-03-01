"use client"

import { useState } from "react"
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileWarning,
  Play,
} from "lucide-react"
import { toast } from "sonner"
import { mockIssues, dashboardStats } from "@/lib/mock-data"
import type { Issue, IssueStatus } from "@/lib/mock-data"
import { StatsCard } from "@/components/stats-card"
import { StatusTag } from "@/components/status-tag"
import { PriorityBadge } from "@/components/priority-badge"
import { MapSection } from "@/components/map-section"
import {
  DashboardSidebar,
  DashboardMobileNav,
} from "@/components/dashboard-sidebar"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [issues, setIssues] = useState<Issue[]>([...mockIssues])

  function updateStatus(id: string, status: IssueStatus) {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === id ? { ...issue, status } : issue
      )
    )
    const label = status === "in-progress" ? "In Progress" : "Resolved"
    toast.success(`Issue marked as ${label}`)
  }

  return (
    <div className="flex min-h-[calc(100dvh-4rem)]">
      <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1">
        <DashboardMobileNav activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="px-4 py-6 lg:px-8">
          <h1 className="text-xl font-bold text-foreground">Authority Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Manage and resolve civic issues reported by the community
          </p>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatsCard
              title="Total Issues"
              value={dashboardStats.totalIssues}
              icon={FileWarning}
              trend="+12 this week"
            />
            <StatsCard
              title="High Priority"
              value={dashboardStats.highPriority}
              icon={AlertTriangle}
              trend="+3 new"
            />
            <StatsCard
              title="Resolved"
              value={dashboardStats.resolved}
              icon={CheckCircle2}
              trend="+8 this week"
            />
            <StatsCard
              title="Avg Response"
              value={dashboardStats.avgResponseTime}
              icon={Clock}
            />
          </div>

          {/* Issues Table */}
          <section className="mt-8">
            <h2 className="text-lg font-bold text-foreground">Ranked Issues</h2>

            {/* Desktop */}
            <div className="mt-4 hidden overflow-hidden rounded-2xl border border-border md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/50">
                      <th className="px-4 py-3 text-left font-medium text-foreground">Issue</th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">Category</th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">Priority</th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">Status</th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues
                      .sort((a, b) => b.priority - a.priority)
                      .map((issue) => (
                        <tr
                          key={issue.id}
                          className="border-b border-border last:border-0 transition-colors hover:bg-secondary/30"
                        >
                          <td className="px-4 py-3">
                            <div>
                              <p className="font-medium text-foreground">{issue.title}</p>
                              <p className="text-xs text-muted-foreground">{issue.location}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                              {issue.category}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <PriorityBadge score={issue.priority} />
                          </td>
                          <td className="px-4 py-3">
                            <StatusTag status={issue.status} />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {issue.status !== "in-progress" && issue.status !== "resolved" && (
                                <button
                                  onClick={() => updateStatus(issue.id, "in-progress")}
                                  className="flex items-center gap-1 rounded-lg bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-200"
                                >
                                  <Play className="h-3 w-3" />
                                  In Progress
                                </button>
                              )}
                              {issue.status !== "resolved" && (
                                <button
                                  onClick={() => updateStatus(issue.id, "resolved")}
                                  className="flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-200"
                                >
                                  <CheckCircle2 className="h-3 w-3" />
                                  Resolve
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="mt-4 flex flex-col gap-3 md:hidden">
              {issues
                .sort((a, b) => b.priority - a.priority)
                .map((issue) => (
                  <div key={issue.id} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-foreground">{issue.title}</h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">{issue.location}</p>
                      </div>
                      <StatusTag status={issue.status} />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                        {issue.category}
                      </span>
                      <PriorityBadge score={issue.priority} />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      {issue.status !== "in-progress" && issue.status !== "resolved" && (
                        <button
                          onClick={() => updateStatus(issue.id, "in-progress")}
                          className="flex items-center gap-1 rounded-lg bg-sky-100 px-2.5 py-1.5 text-xs font-medium text-sky-800"
                        >
                          <Play className="h-3 w-3" />
                          In Progress
                        </button>
                      )}
                      {issue.status !== "resolved" && (
                        <button
                          onClick={() => updateStatus(issue.id, "resolved")}
                          className="flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1.5 text-xs font-medium text-emerald-800"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Resolve
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Heatmap */}
          <section className="mt-8">
            <h2 className="text-lg font-bold text-foreground">Issue Heatmap</h2>
            <div className="mt-4">
              <MapSection className="min-h-[300px]" label="Heatmap View" />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
