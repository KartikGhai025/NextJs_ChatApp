"use client"

import { useState } from "react"
import { Menu, MoreVertical, Bell, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useRouter, usePathname } from "next/navigation"
import { useChatContext } from "@/contexts/chat-context"

interface TopNavMobileProps {
  onOpenSidebar?: () => void
  selectedConversationId?: string
}

export function TopNavMobile({ onOpenSidebar, selectedConversationId }: TopNavMobileProps) {
  const { users, notifications } = useChatContext()
  const router = useRouter()
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const currentUser = users.current
  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length

  const getPageTitle = () => {
    if (pathname.startsWith("/feed")) return "Feed"
    if (pathname.startsWith("/explore")) return "Explore"
    if (pathname.startsWith("/profile")) return "Profile"
    if (pathname.startsWith("/settings")) return "Settings"
    if (pathname.startsWith("/notifications")) return "Notifications"
    if (selectedConversationId) {
      const conversation = users[selectedConversationId]
      return conversation?.name || "Chat"
    }
    return "Chats"
  }

  const showBackButton = pathname.includes("/edit") || pathname.includes("/notifications")

  return (
    <>
      <div className="flex items-center justify-between border-b border-border bg-background p-4">
        <div className="flex items-center gap-3">
          {onOpenSidebar && !showBackButton ? (
            <Button variant="ghost" size="icon" onClick={onOpenSidebar}>
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open sidebar</span>
            </Button>
          ) : showBackButton ? (
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <Menu className="h-5 w-5" />
              <span className="sr-only">Go back</span>
            </Button>
          ) : (
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="p-6 border-b">
                    <h1 className="text-xl font-bold">Social Chat</h1>
                  </div>

                  {/* Navigation */}
                  <nav className="flex-1 p-4 space-y-2">
                    <Button
                      variant={pathname.startsWith("/feed") ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/feed")
                        setIsMenuOpen(false)
                      }}
                    >
                      Feed
                    </Button>
                    <Button
                      variant={pathname === "/" ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/")
                        setIsMenuOpen(false)
                      }}
                    >
                      Chats
                    </Button>
                    <Button
                      variant={pathname.startsWith("/explore") ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/explore")
                        setIsMenuOpen(false)
                      }}
                    >
                      Explore
                    </Button>
                    <Button
                      variant={pathname.startsWith("/notifications") ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/notifications")
                        setIsMenuOpen(false)
                      }}
                    >
                      Notifications
                      {unreadNotificationsCount > 0 && (
                        <Badge className="ml-auto h-5 w-5 p-0 text-xs">{unreadNotificationsCount}</Badge>
                      )}
                    </Button>
                    <Button
                      variant={pathname.startsWith("/profile") ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/profile")
                        setIsMenuOpen(false)
                      }}
                    >
                      Profile
                    </Button>
                    <Button
                      variant={pathname.startsWith("/settings") ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/settings")
                        setIsMenuOpen(false)
                      }}
                    >
                      Settings
                    </Button>
                  </nav>

                  {/* User Profile */}
                  <div className="p-4 border-t">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 h-12"
                      onClick={() => {
                        router.push("/profile/current")
                        setIsMenuOpen(false)
                      }}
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
              </SheetContent>
            </Sheet>
          )}

          <h1 className="font-semibold text-lg">{getPageTitle()}</h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative" onClick={() => router.push("/notifications")}>
            <Bell className="h-5 w-5" />
            {unreadNotificationsCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">{unreadNotificationsCount}</Badge>
            )}
            <span className="sr-only">Notifications</span>
          </Button>

          {/* More options for specific pages */}
          {(selectedConversationId || pathname.startsWith("/profile")) && (
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-5 w-5" />
              <span className="sr-only">More options</span>
            </Button>
          )}
        </div>
      </div>

      {/* Floating Action Button for mobile */}
      {(pathname.startsWith("/feed") || pathname.startsWith("/explore")) && (
        <Button
          size="icon"
          className="fixed bottom-20 right-6 h-14 w-14 rounded-full shadow-lg z-40"
          onClick={() => {
            // TODO: Open new post/story dialog
            console.log("Opening new post dialog")
          }}
        >
          <Plus className="h-6 w-6" />
        </Button>
      )}
    </>
  )
}
