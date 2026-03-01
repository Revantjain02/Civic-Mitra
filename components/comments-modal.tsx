"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const mockComments = [
  { id: "1", user: "Sarah Chen", avatar: "SC", text: "I confirmed this issue today. It looks worse than last week.", time: "1h ago" },
  { id: "2", user: "Marcus Johnson", avatar: "MJ", text: "The city council needs to address this immediately.", time: "3h ago" },
  { id: "3", user: "Emma Wilson", avatar: "EW", text: "I nearly had an accident here yesterday. Very dangerous!", time: "5h ago" },
]

interface CommentsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  issueId: string | null
}

export function CommentsModal({ open, onOpenChange }: CommentsModalProps) {
  const [comment, setComment] = useState("")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Comments</DialogTitle>
        </DialogHeader>

        <div className="flex max-h-80 flex-col gap-4 overflow-y-auto pr-1">
          {mockComments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                {c.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-foreground">{c.user}</span>
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-border pt-4">
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send comment</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
