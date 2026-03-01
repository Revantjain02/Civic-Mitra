"use client"

import { useState } from "react"
import { Heart, MessageCircle, MapPin, CheckCircle2, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Issue } from "@/lib/mock-data"
import { StatusTag } from "./status-tag"
import { PriorityBadge } from "./priority-badge"

interface IssueCardProps {
  issue: Issue
  onOpenComments?: (id: string) => void
}

export function IssueCard({ issue, onOpenComments }: IssueCardProps) {
  const [liked, setLiked] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [likeCount, setLikeCount] = useState(issue.likes)
  const [confirmCount, setConfirmCount] = useState(issue.confirmations)

  return (
    <article className="group rounded-2xl border border-border bg-card p-4 transition-all hover:shadow-md">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
          {issue.user.avatar}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{issue.user.name}</p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{issue.location}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <StatusTag status={issue.status} />
          <span className="text-xs text-muted-foreground">{issue.createdAt}</span>
        </div>
      </div>

      {/* Image */}
      {issue.imageUrl && (
        <div className="mt-3 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-secondary/50">
          <ImageIcon className="h-12 w-12 text-muted-foreground/40" />
        </div>
      )}

      {/* Content */}
      <div className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground leading-snug">{issue.title}</h3>
          <PriorityBadge score={issue.priority} />
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
          {issue.description}
        </p>
      </div>

      {/* Category */}
      <div className="mt-3">
        <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
          {issue.category}
        </span>
      </div>

      {/* Actions */}
      <div className="mt-3 flex items-center gap-4 border-t border-border pt-3">
        <button
          onClick={() => {
            setLiked(!liked)
            setLikeCount((c) => (liked ? c - 1 : c + 1))
          }}
          className={cn(
            "flex items-center gap-1.5 text-sm transition-colors",
            liked ? "text-red-500" : "text-muted-foreground hover:text-red-500"
          )}
        >
          <Heart className={cn("h-4 w-4", liked && "fill-current")} />
          <span className="tabular-nums">{likeCount}</span>
        </button>

        <button
          onClick={() => onOpenComments?.(issue.id)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="tabular-nums">{issue.comments}</span>
        </button>

        <button
          onClick={() => {
            setConfirmed(!confirmed)
            setConfirmCount((c) => (confirmed ? c - 1 : c + 1))
          }}
          className={cn(
            "ml-auto flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all",
            confirmed
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-primary/20"
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Confirm</span>
          <span className="tabular-nums">{confirmCount}</span>
        </button>
      </div>
    </article>
  )
}
