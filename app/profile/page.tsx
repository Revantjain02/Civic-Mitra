"use client"

import { Award, CheckCircle2, FileText, Star, Calendar } from "lucide-react"
import { mockUser, badges, mockIssues } from "@/lib/mock-data"
import { StatusTag } from "@/components/status-tag"
import { PriorityBadge } from "@/components/priority-badge"

export default function ProfilePage() {
  const userIssues = mockIssues.slice(0, 5)

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Profile Header */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-xl font-bold text-primary">
            {mockUser.avatar}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold text-foreground">{mockUser.name}</h1>
            <p className="text-sm text-muted-foreground">{mockUser.email}</p>
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>Joined {mockUser.joinedDate}</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center rounded-xl bg-secondary/50 p-3">
            <Star className="h-5 w-5 text-primary" />
            <span className="mt-1 text-lg font-bold text-foreground">{mockUser.points}</span>
            <span className="text-xs text-muted-foreground">Points</span>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-secondary/50 p-3">
            <FileText className="h-5 w-5 text-primary" />
            <span className="mt-1 text-lg font-bold text-foreground">{mockUser.issuesReported}</span>
            <span className="text-xs text-muted-foreground">Reported</span>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-secondary/50 p-3">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span className="mt-1 text-lg font-bold text-foreground">{mockUser.issuesResolved}</span>
            <span className="text-xs text-muted-foreground">Resolved</span>
          </div>
        </div>
      </div>

      {/* Badge System */}
      <section className="mt-6">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">Badges</h2>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {badges.map((badge) => {
            const isEarned = mockUser.issuesReported >= badge.threshold
            return (
              <div
                key={badge.name}
                className={`flex items-center gap-4 rounded-2xl border p-4 transition-all ${
                  isEarned
                    ? "border-primary/30 bg-primary/5"
                    : "border-border bg-card opacity-60"
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isEarned ? badge.color : "bg-muted"
                  }`}
                >
                  <Award
                    className={`h-6 w-6 ${
                      isEarned ? "text-white" : "text-muted-foreground"
                    }`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground">{badge.name}</h3>
                    {isEarned && (
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{badge.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* User Issues */}
      <section className="mt-6">
        <h2 className="text-lg font-bold text-foreground">Your Reported Issues</h2>

        <div className="mt-3 flex flex-col gap-3">
          {userIssues.map((issue) => (
            <div
              key={issue.id}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">{issue.title}</h3>
                <StatusTag status={issue.status} />
              </div>
              <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                {issue.description}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                  {issue.category}
                </span>
                <PriorityBadge score={issue.priority} />
                <span className="text-xs text-muted-foreground">{issue.createdAt}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
