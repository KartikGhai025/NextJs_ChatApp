"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Home, MessageCircle, User, Settings, Search, Bell, Plus } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"
import { useChatContext } from "@/contexts/chat-context"
import { cn } from "@/lib/utils"

export function DesktopNav() {
  const router = useRouter()
  const pathname = usePathname()
  const { users } = useChatContext()
  const [showNewPostDialog, setShowNewPostDialog] = useState(false)

  const currentUser = users.current

  const navItems = [
    {
      icon: Home,
      label: "Feed",
      href: "/feed",
      isActive: pathname.startsWith("/feed"),
    },
    {
      icon: MessageCircle,
      label: "Chats",
      href: "/",
      isActive: pathname === "/" || pathname.startsWith("/chat"),
    },
    {
      icon: Search,
      label: "Explore",
      href: "/explore",
      isActive: pathname.startsWith("/explore"),
    },
    {
      icon: Bell,
      label: "Notifications",
      href: "/notifications",
      isActive: pathname.startsWith("/notifications"),
    },
    {
      icon: User,
      label: "Profile",
      href: "/profile",
      isActive: pathname.startsWith("/profile"),
    },
    {
      icon: Settings,
      label: "Settings",
      href: "/settings",
      isActive: pathname.startsWith("/settings"),
    },
  ]

  const handleNewPost = () => {
    setShowNewPostDialog(true)
    // TODO: Open new post dialog
  }

  return (
    <TooltipProvider>
      <div className="hidden md:flex flex-col w-64 border-r border-border bg-background h-screen">
        {/* Header */}
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold">Social Chat</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Button
                    variant={item.isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 h-12 text-base",
                      item.isActive && "bg-secondary text-secondary-foreground",
                    )}
                    onClick={() => router.push(item.href)}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            )
          })}

          {/* New Post Button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button className="w-full justify-start gap-3 h-12 text-base mt-4" onClick={handleNewPost}>
                <Plus className="h-5 w-5" />
                New Post
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Create new post</p>
            </TooltipContent>
          </Tooltip>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-12"
            onClick={() => router.push("/profile/current")}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={currentUser?.avatar || "/placeholder.svg"} />
              <AvatarFallback>{currentUser?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start">
              <span className="text-sm font-medium">{currentUser?.name}</span>
              <span className="text-xs text-muted-foreground">@{currentUser?.username}</span>
            </div>
          </Button>
        </div>
      </div>
    </TooltipProvider>
  )
}
