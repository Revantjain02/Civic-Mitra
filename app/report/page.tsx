"use client"

import { useState } from "react"
import { Upload, MapPin, ImageIcon } from "lucide-react"
import { toast } from "sonner"
import { categories, mockIssues } from "@/lib/mock-data"
import { StatusTag } from "@/components/status-tag"
import { PriorityBadge } from "@/components/priority-badge"
import { MapSection } from "@/components/map-section"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function ReportPage() {
  const [dragActive, setDragActive] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    toast.success("Issue reported successfully! Thank you for contributing.", {
      duration: 4000,
    })
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Form */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h1 className="text-xl font-bold text-foreground">Report an Issue</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Help improve your community by reporting civic issues.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className="text-sm font-medium text-foreground">
              Issue Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Pothole on Main Street"
              className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="details" className="text-sm font-medium text-foreground">
              Add brief details
            </label>
            <textarea
              id="details"
              rows={4}
              placeholder="Describe the issue in detail..."
              className="resize-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Category</label>
            <Select>
              <SelectTrigger className="w-full rounded-xl">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Photo upload */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Photo (optional)</label>
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragActive(true)
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragActive(false)
              }}
              className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 transition-colors ${
                dragActive
                  ? "border-primary bg-primary/5"
                  : "border-input hover:border-primary/50"
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <Upload className="h-6 w-6 text-secondary-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                Drag and drop your photo here
              </p>
              <p className="text-xs text-muted-foreground">or click to browse</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl bg-primary/15 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/25"
            >
              <MapPin className="h-4 w-4" />
              Use My Location
            </button>
            <MapSection className="min-h-[180px]" />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Submit Issue
          </button>
        </form>
      </div>

      {/* Reported Issues Section */}
      <section className="mt-8">
        <h2 className="text-lg font-bold text-foreground">Reported Issues</h2>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-hidden rounded-2xl border border-border md:block">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="px-4 py-3 text-left font-medium text-foreground">Title</th>
                  <th className="px-4 py-3 text-left font-medium text-foreground">Category</th>
                  <th className="px-4 py-3 text-left font-medium text-foreground">Location</th>
                  <th className="px-4 py-3 text-left font-medium text-foreground">Priority</th>
                  <th className="px-4 py-3 text-left font-medium text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockIssues.slice(0, 5).map((issue) => (
                  <tr key={issue.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{issue.title}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                        {issue.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{issue.location}</td>
                    <td className="px-4 py-3">
                      <PriorityBadge score={issue.priority} />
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

        {/* Mobile Card List */}
        <div className="mt-4 flex flex-col gap-3 md:hidden">
          {mockIssues.slice(0, 5).map((issue) => (
            <div
              key={issue.id}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">{issue.title}</h3>
                <StatusTag status={issue.status} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                  {issue.category}
                </span>
                <PriorityBadge score={issue.priority} />
              </div>
              <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                <ImageIcon className="h-3 w-3" />
                <span>{issue.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
