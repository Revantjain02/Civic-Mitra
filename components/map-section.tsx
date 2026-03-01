import { MapPin } from "lucide-react"

interface MapSectionProps {
  className?: string
  label?: string
}

export function MapSection({ className, label = "Map Preview" }: MapSectionProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-secondary/30 p-8 ${className ?? ""}`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
        <MapPin className="h-7 w-7 text-primary" />
      </div>
      <p className="mt-3 text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-xs text-muted-foreground/70">Google Maps integration placeholder</p>
    </div>
  )
}
