"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, UserPlus, AtSign, Smile } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { useChatContext } from "@/contexts/chat-context"
import type { Notification } from "@/lib/types"
import { useRouter } from "next/navigation"

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead?: (id: string) => void
}

export function NotificationItem({ notification, onMarkAsRead }: NotificationItemProps) {
  const { users, posts } = useChatContext()
  const router = useRouter()

  const user = users[notification.userId]
  const post = notification.metadata?.postId ? posts[notification.metadata.postId] : null

  if (!user) return null

  const getNotificationIcon = () => {
    switch (notification.type) {
      case "like":
        return <Heart className="h-4 w-4 text-red-500" />
      case "comment":
        return <MessageCircle className="h-4 w-4 text-blue-500" />
      case "follow":
        return <UserPlus className="h-4 w-4 text-green-500" />
      case "mention":
        return <AtSign className="h-4 w-4 text-purple-500" />
      case "story_reaction":
        return <Smile className="h-4 w-4 text-orange-500" />
      default:
        return null
    }
  }

  const getNotificationText = () => {
    switch (notification.type) {
      case "like":
        return "liked your post"
      case "comment":
        return "commented on your post"
      case "follow":
        return "started following you"
      case "mention":
        return "mentioned you in a post"
      case "story_reaction":
        return `reacted to your story with ${notification.metadata?.emoji}`
      default:
        return "interacted with your content"
    }
  }

  const handleClick = () => {
    if (!notification.isRead && onMarkAsRead) {
      onMarkAsRead(notification.id)
    }

    // Navigate to relevant content
    if (notification.metadata?.postId) {
      router.push(`/feed?post=${notification.metadata.postId}`)
    } else if (notification.type === "follow") {
      router.push(`/profile/${notification.userId}`)
    }
  }

  return (
    <div
      className={`flex gap-3 p-4 hover:bg-muted/50 cursor-pointer transition-colors ${
        !notification.isRead ? "bg-blue-50 dark:bg-blue-950/20" : ""
      }`}
      onClick={handleClick}
    >
      {/* Notification icon */}
      <div className="relative">
        <Avatar className="h-10 w-10">
          <AvatarImage src={user.avatar || "/placeholder.svg"} />
          <AvatarFallback>{user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-1 border">{getNotificationIcon()}</div>
      </div>

      {/* Notification content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm">
              <span className="font-semibold">{user.name}</span> {getNotificationText()}
            </p>

            {/* Show comment content or post preview */}
            {notification.content && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{notification.content}</p>
            )}

            {/* Show post preview for likes */}
            {notification.type === "like" && post && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-1">"{post.content}"</p>
            )}

            <p className="text-xs text-muted-foreground mt-1">
              {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
            </p>
          </div>

          {/* Unread indicator */}
          {!notification.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1 flex-shrink-0" />}
        </div>

        {/* Post thumbnail for relevant notifications */}
        {post && post.mediaUrls && post.mediaUrls.length > 0 && (
          <div className="mt-2">
            <img
              src={post.mediaUrls[0] || "/placeholder.svg"}
              alt="Post thumbnail"
              className="w-12 h-12 rounded object-cover"
            />
          </div>
        )}
      </div>
    </div>
  )
}
