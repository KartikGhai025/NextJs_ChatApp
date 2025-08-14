"use client"

import type React from "react"

import { useState } from "react"
import { MoreVertical, Pin, VolumeX, Archive, Trash2, Check, CheckCheck } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useChat } from "@/contexts/chat-context"
import type { Message } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ConversationItemProps {
  conversationId: string
  name: string
  avatar?: string
  lastMessage?: Message
  unreadCount: number
  isPinned: boolean
  isMuted: boolean
  isActive: boolean
  participants: string[]
  onClick: () => void
}

export function ConversationItem({
  conversationId,
  name,
  avatar,
  lastMessage,
  unreadCount,
  isPinned,
  isMuted,
  isActive,
  participants,
  onClick,
}: ConversationItemProps) {
  const { state } = useChat()
  const [showMenu, setShowMenu] = useState(false)

  // Get presence status for direct chats
  const getPresenceStatus = () => {
    if (participants.length === 2) {
      const otherParticipant = participants.find((id) => id !== state.currentUser.id)
      if (otherParticipant) {
        return state.users[otherParticipant]?.status || "offline"
      }
    }
    return null
  }

  const formatLastMessageContent = (message: Message) => {
    switch (message.type) {
      case "image":
        return "📷 Photo"
      case "file":
        return `📎 ${message.metadata?.fileName || "File"}`
      case "system":
        return message.content
      default:
        return message.content
    }
  }

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (diffInHours < 168) {
      // Less than a week
      return date.toLocaleDateString([], { weekday: "short" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  const handleContextMenu = (action: string) => {
    console.log(`${action} conversation:`, conversationId)
    setShowMenu(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onClick()
    }
    if (e.key === "Escape") {
      setShowMenu(false)
    }
  }

  const presenceStatus = getPresenceStatus()
  const isCurrentUserSender = lastMessage?.senderId === state.currentUser.id

  return (
    <div
      className={cn(
        "group relative flex items-center gap-3 rounded-lg p-3 transition-colors cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isActive && "bg-accent",
        isMuted && "opacity-60",
      )}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="listitem"
      aria-label={`Conversation with ${name}${unreadCount > 0 ? `, ${unreadCount} unread messages` : ""}`}
      aria-current={isActive ? "true" : undefined}
    >
      {/* Avatar with presence indicator */}
      <div className="relative flex-shrink-0">
        <Avatar className="h-12 w-12">
          <AvatarImage src={avatar || "/placeholder.svg"} alt={`${name} avatar`} />
          <AvatarFallback className="text-sm">
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>
        {presenceStatus && (
          <div
            className={cn(
              "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background",
              presenceStatus === "online" && "bg-green-500",
              presenceStatus === "away" && "bg-yellow-500",
              presenceStatus === "offline" && "bg-gray-400",
            )}
            aria-label={`${presenceStatus} status`}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className={cn("font-medium text-sm truncate", unreadCount > 0 && "font-semibold")}>{name}</h3>
            {isPinned && <Pin className="h-3 w-3 text-muted-foreground flex-shrink-0" aria-label="Pinned" />}
            {isMuted && <VolumeX className="h-3 w-3 text-muted-foreground flex-shrink-0" aria-label="Muted" />}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {lastMessage && (
              <span
                className="text-xs text-muted-foreground"
                aria-label={`Last message ${formatTimestamp(lastMessage.timestamp)}`}
              >
                {formatTimestamp(lastMessage.timestamp)}
              </span>
            )}
            {unreadCount > 0 && (
              <Badge
                variant="default"
                className="h-5 min-w-5 text-xs px-1.5"
                aria-label={`${unreadCount} unread messages`}
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </Badge>
            )}
          </div>
        </div>

        {lastMessage && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 min-w-0 flex-1">
              {isCurrentUserSender && (
                <div className="flex-shrink-0">
                  {lastMessage.status === "read" ? (
                    <CheckCheck className="h-3 w-3 text-blue-500" aria-label="Read" />
                  ) : lastMessage.status === "delivered" ? (
                    <CheckCheck className="h-3 w-3 text-muted-foreground" aria-label="Delivered" />
                  ) : (
                    <Check className="h-3 w-3 text-muted-foreground" aria-label="Sent" />
                  )}
                </div>
              )}
              <p
                className={cn(
                  "text-sm text-muted-foreground truncate",
                  unreadCount > 0 && "font-medium text-foreground",
                )}
              >
                {formatLastMessageContent(lastMessage)}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Context Menu */}
      <DropdownMenu open={showMenu} onOpenChange={setShowMenu}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity",
              showMenu && "opacity-100",
            )}
            onClick={(e) => {
              e.stopPropagation()
              setShowMenu(true)
            }}
            aria-label="More conversation options"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={() => handleContextMenu(isPinned ? "unpin" : "pin")}>
            <Pin className="mr-2 h-4 w-4" />
            {isPinned ? "Unpin" : "Pin"} Conversation
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleContextMenu(isMuted ? "unmute" : "mute")}>
            <VolumeX className="mr-2 h-4 w-4" />
            {isMuted ? "Unmute" : "Mute"} Notifications
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleContextMenu("archive")}>
            <Archive className="mr-2 h-4 w-4" />
            Archive Conversation
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => handleContextMenu("delete")}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Conversation
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
