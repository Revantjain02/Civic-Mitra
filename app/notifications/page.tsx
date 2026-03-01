"use client"

import { Bell, CheckCircle2, MessageCircle, ThumbsUp, AlertTriangle } from "lucide-react"

const notifications = [
  {
    id: "1",
    type: "status" as const,
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
    title: "Issue Resolved",
    message: "\"Overflowing garbage bins at Market Square\" has been resolved by the city.",
    time: "2h ago",
    unread: true,
  },
  {
    id: "2",
    type: "comment" as const,
    icon: MessageCircle,
    iconColor: "text-sky-600",
    iconBg: "bg-sky-100",
    title: "New Comment",
    message: "Sarah Chen commented on \"Massive pothole on Elm Street\".",
    time: "4h ago",
    unread: true,
  },
  {
    id: "3",
    type: "like" as const,
    icon: ThumbsUp,
    iconColor: "text-primary",
    iconBg: "bg-primary/15",
    title: "Issue Liked",
    message: "15 people liked your issue \"Broken street light on Main Road\".",
    time: "1d ago",
    unread: false,
  },
  {
    id: "4",
    type: "alert" as const,
    icon: AlertTriangle,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    title: "High Priority Alert",
    message: "\"Missing stop sign at Cedar Lane\" has been upgraded to critical priority.",
    time: "2d ago",
    unread: false,
  },
]

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15">
          <Bell className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground">Stay updated on your issues</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {notifications.map((n) => {
          const Icon = n.icon
          return (
            <div
              key={n.id}
              className={`flex gap-3 rounded-2xl border p-4 transition-colors ${
                n.unread
                  ? "border-primary/20 bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${n.iconBg}`}
              >
                <Icon className={`h-5 w-5 ${n.iconColor}`} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{n.title}</h3>
                  {n.unread && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                  )}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground leading-relaxed">
                  {n.message}
                </p>
                <span className="mt-1 text-xs text-muted-foreground/70">{n.time}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
