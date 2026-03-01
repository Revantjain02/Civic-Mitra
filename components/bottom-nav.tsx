"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Bell, Plus, Trophy, User } from "lucide-react"
import { cn } from "@/lib/utils"

const bottomLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/notifications", label: "Alerts", icon: Bell },
  { href: "/report", label: "Report", icon: Plus, isCenter: true },
  { href: "/leaderboard", label: "Board", icon: Trophy },
  { href: "/profile", label: "Profile", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  if (pathname.startsWith("/dashboard")) return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/90 backdrop-blur-md md:hidden">
      <div className="flex h-16 items-center justify-around px-2">
        {bottomLinks.map((link) => {
          const isActive = pathname === link.href
          const Icon = link.icon

          if (link.isCenter) {
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex -mt-5 h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
              >
                <Icon className="h-6 w-6" />
                <span className="sr-only">{link.label}</span>
              </Link>
            )
          }

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1 text-xs transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
