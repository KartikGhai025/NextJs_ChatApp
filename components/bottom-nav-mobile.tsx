"use client"

import { Home, MessageCircle, Search, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter, usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function BottomNavMobile() {
  const router = useRouter()
  const pathname = usePathname()

  const navItems = [
    {
      icon: Home,
      label: "Feed",
      href: "/feed",
      isActive: pathname.startsWith("/feed"),
    },
    {
      icon: Search,
      label: "Explore",
      href: "/explore",
      isActive: pathname.startsWith("/explore"),
    },
    {
      icon: MessageCircle,
      label: "Chats",
      href: "/",
      isActive: pathname === "/" || pathname.startsWith("/chat"),
    },
    {
      icon: User,
      label: "Profile",
      href: "/profile",
      isActive: pathname.startsWith("/profile"),
    },
  ]

  return (
    <div className="flex items-center justify-around border-t border-border bg-background p-2 safe-area-inset-bottom">
      {navItems.map((item) => {
        const Icon = item.icon
        return (
          <Button
            key={item.href}
            variant="ghost"
            size="sm"
            className={cn("flex flex-col gap-1 h-auto py-2 px-4", item.isActive && "text-primary")}
            onClick={() => router.push(item.href)}
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </Button>
        )
      })}
    </div>
  )
}
