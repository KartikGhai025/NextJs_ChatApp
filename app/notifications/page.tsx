"use client"

import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { NotificationItem } from "@/components/notification-item"
import { TopNavMobile } from "@/components/top-nav-mobile"
import { useChatContext } from "@/contexts/chat-context"
import { useMobile } from "@/hooks/use-mobile"
import { isToday, isYesterday, format } from "date-fns"

export default function NotificationsPage() {
  const { notifications } = useChatContext()
  const isMobile = useMobile()
  const [localNotifications, setLocalNotifications] = useState(notifications)

  const handleMarkAsRead = (id: string) => {
    setLocalNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)))
  }

  const handleMarkAllAsRead = () => {
    setLocalNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })))
  }

  // Group notifications by day
  const groupedNotifications = localNotifications.reduce(
    (groups, notification) => {
      const date = notification.timestamp
      let key: string

      if (isToday(date)) {
        key = "Today"
      } else if (isYesterday(date)) {
        key = "Yesterday"
      } else {
        key = format(date, "MMMM d, yyyy")
      }

      if (!groups[key]) {
        groups[key] = []
      }
      groups[key].push(notification)
      return groups
    },
    {} as Record<string, typeof notifications>,
  )

  // Sort groups by date (most recent first)
  const sortedGroups = Object.entries(groupedNotifications).sort(([a], [b]) => {
    if (a === "Today") return -1
    if (b === "Today") return 1
    if (a === "Yesterday") return -1
    if (b === "Yesterday") return 1
    return new Date(b).getTime() - new Date(a).getTime()
  })

  const unreadCount = localNotifications.filter((n) => !n.isRead).length

  return (
    <div className="flex h-screen flex-col bg-background">
      {isMobile && (
        <div className="flex-shrink-0 sticky top-0 z-50 bg-background border-b">
          <TopNavMobile />
        </div>
      )}

      <div className="flex-shrink-0 sticky top-16 md:top-0 z-40 bg-background border-b p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Notifications</h1>
            {unreadCount > 0 && <p className="text-sm text-muted-foreground">{unreadCount} unread</p>}
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={handleMarkAllAsRead}>
              Mark all as read
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="pb-20">
            {sortedGroups.length > 0 ? (
              <div>
                {sortedGroups.map(([date, notifications]) => (
                  <div key={date}>
                    <div className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 py-2 border-b">
                      <h2 className="text-sm font-medium text-muted-foreground">{date}</h2>
                    </div>
                    <div>
                      {notifications
                        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                        .map((notification, index) => (
                          <div key={notification.id}>
                            <NotificationItem notification={notification} onMarkAsRead={handleMarkAsRead} />
                            {index < notifications.length - 1 && <Separator />}
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center p-4">
                  <div className="mb-4 text-6xl">🔔</div>
                  <h3 className="text-lg font-medium mb-2">No notifications yet</h3>
                  <p className="text-muted-foreground text-sm">
                    When people interact with your posts, you'll see it here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
