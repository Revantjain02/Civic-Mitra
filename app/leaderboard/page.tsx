"use client"

import { useState, useMemo } from "react"
import { ArrowUpDown, Trophy } from "lucide-react"
import { mockIssues, categories } from "@/lib/mock-data"
import type { IssueStatus, Category } from "@/lib/mock-data"
import { StatusTag } from "@/components/status-tag"
import { PriorityBadge } from "@/components/priority-badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type SortKey = "priority" | "daysPending" | "title"

export default function LeaderboardPage() {
  const [sortKey, setSortKey] = useState<SortKey>("priority")
  const [sortAsc, setSortAsc] = useState(false)
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filtered = useMemo(() => {
    let list = [...mockIssues]
    if (filterCategory !== "all") {
      list = list.filter((i) => i.category === filterCategory)
    }
    if (filterStatus !== "all") {
      list = list.filter((i) => i.status === filterStatus)
    }
    list.sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      return sortAsc
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number)
    })
    return list
  }, [sortKey, sortAsc, filterCategory, filterStatus])

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortAsc(!sortAsc)
    } else {
      setSortKey(key)
      setSortAsc(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15">
          <Trophy className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Priority Leaderboard</h1>
          <p className="text-sm text-muted-foreground">
            Issues ranked by community priority score
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[160px] rounded-xl">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[160px] rounded-xl">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Desktop Table */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-border md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="px-4 py-3 text-left font-medium text-foreground w-12">Rank</th>
                <th
                  className="cursor-pointer px-4 py-3 text-left font-medium text-foreground"
                  onClick={() => toggleSort("title")}
                >
                  <span className="inline-flex items-center gap-1">
                    Issue Title
                    <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </span>
                </th>
                <th className="px-4 py-3 text-left font-medium text-foreground">Category</th>
                <th className="px-4 py-3 text-left font-medium text-foreground">Location</th>
                <th
                  className="cursor-pointer px-4 py-3 text-left font-medium text-foreground"
                  onClick={() => toggleSort("priority")}
                >
                  <span className="inline-flex items-center gap-1">
                    Priority
                    <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </span>
                </th>
                <th
                  className="cursor-pointer px-4 py-3 text-left font-medium text-foreground"
                  onClick={() => toggleSort("daysPending")}
                >
                  <span className="inline-flex items-center gap-1">
                    Days
                    <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </span>
                </th>
                <th className="px-4 py-3 text-left font-medium text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((issue, idx) => (
                <tr
                  key={issue.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-secondary/30"
                >
                  <td className="px-4 py-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                      {idx + 1}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground max-w-[200px] truncate">
                    {issue.title}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                      {issue.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground max-w-[140px] truncate">
                    {issue.location}
                  </td>
                  <td className="px-4 py-3">
                    <PriorityBadge score={issue.priority} />
                  </td>
                  <td className="px-4 py-3 tabular-nums text-muted-foreground">
                    {issue.daysPending}d
                  </td>
                  <td className="px-4 py-3">
                    <StatusTag status={issue.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="mt-6 flex flex-col gap-3 md:hidden">
        {filtered.map((issue, idx) => (
          <div
            key={issue.id}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                {idx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-foreground">{issue.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{issue.location}</p>
              </div>
              <StatusTag status={issue.status} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {issue.category}
              </span>
              <PriorityBadge score={issue.priority} />
              <span className="text-xs text-muted-foreground tabular-nums">
                {issue.daysPending}d pending
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
