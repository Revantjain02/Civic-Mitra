"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { mockIssues } from "@/lib/mock-data"
import { IssueCard } from "@/components/issue-card"
import { CommentsModal } from "@/components/comments-modal"

export default function HomePage() {
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [activeIssueId, setActiveIssueId] = useState<string | null>(null)

  function openComments(id: string) {
    setActiveIssueId(id)
    setCommentsOpen(true)
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      {/* Hero */}
      <div className="mb-6 rounded-2xl bg-primary/10 p-5">
        <h1 className="text-xl font-bold text-foreground text-balance">
          Your Community Feed
        </h1>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
          See what issues are being reported near you. Like, confirm, and comment to help prioritize.
        </p>
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-4">
        {mockIssues.map((issue) => (
          <IssueCard
            key={issue.id}
            issue={issue}
            onOpenComments={openComments}
          />
        ))}
      </div>

      {/* Floating Report Button (desktop) */}
      <Link
        href="/report"
        className="fixed bottom-24 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 md:flex"
      >
        <Plus className="h-6 w-6" />
        <span className="sr-only">Report new issue</span>
      </Link>

      <CommentsModal
        open={commentsOpen}
        onOpenChange={setCommentsOpen}
        issueId={activeIssueId}
      />
    </div>
  )
}
