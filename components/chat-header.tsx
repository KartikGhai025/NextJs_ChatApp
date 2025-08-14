"use client"

import { useState } from "react"
import { Phone, Video, Info } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ChatInfoSheet } from "@/components/chat-info-sheet"
import { useChat } from "@/contexts/chat-context"
import { cn } from "@/lib/utils"

interface ChatHeaderProps {
  conversationId: string
}

export function ChatHeader({ conversationId }: ChatHeaderProps) {
  const { state } = useChat()
  const [infoOpen, setInfoOpen] = useState(false)

  const conversation = state.conversations[conversationId]
  if (!conversation) return null

  const getConversationName = () => {
    if (conversation.type === "group" && conversation.name) {
      return conversation.name
    }

    const otherParticipant = conversation.participants.find((id) => id !== state.currentUser.id)
    return otherParticipant ? state.users[otherParticipant]?.name || "Unknown" : "Unknown"
  }

  const getConversationAvatar = () => {
    if (conversation.type === "group") {
      return conversation.avatar
    }

    const otherParticipant = conversation.participants.find((id) => id !== state.currentUser.id)
    return otherParticipant ? state.users[otherParticipant]?.avatar : undefined
  }

  const getPresenceInfo = () => {
    if (conversation.type === "group") {
      const onlineCount = conversation.participants.filter(
        (id) => id !== state.currentUser.id && state.users[id]?.status === "online",
      ).length
      return {
        status: onlineCount > 0 ? "online" : "offline",
        text: `${conversation.participants.length} members, ${onlineCount} online`,
      }
    }

    const otherParticipant = conversation.participants.find((id) => id !== state.currentUser.id)
    if (otherParticipant) {
      const user = state.users[otherParticipant]
      const status = user?.status || "offline"
      let statusText = status

      if (status === "offline" && user?.lastSeen) {
        const now = new Date()
        const diffInMinutes = Math.floor((now.getTime() - user.lastSeen.getTime()) / (1000 * 60))

        if (diffInMinutes < 60) {
          statusText = `last seen ${diffInMinutes}m ago`
        } else if (diffInMinutes < 1440) {
          statusText = `last seen ${Math.floor(diffInMinutes / 60)}h ago`
        } else {
          statusText = `last seen ${Math.floor(diffInMinutes / 1440)}d ago`
        }
      }

      return { status, text: statusText }
    }

    return { status: "offline", text: "offline" }
  }

  const presenceInfo = getPresenceInfo()

  return (
    <div className="flex items-center justify-between border-b border-border bg-background p-4">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="relative">
          <Avatar className="h-10 w-10">
            <AvatarImage src={getConversationAvatar() || "/placeholder.svg"} />
            <AvatarFallback>
              {getConversationName()
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {conversation.type === "direct" && (
            <div
              className={cn(
                "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background",
                presenceInfo.status === "online" && "bg-green-500",
                presenceInfo.status === "away" && "bg-yellow-500",
                presenceInfo.status === "offline" && "bg-gray-400",
              )}
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold text-lg truncate">{getConversationName()}</h2>
          <p className="text-sm text-muted-foreground truncate">{presenceInfo.text}</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={() => console.log("Voice call")}>
          <Phone className="h-4 w-4" />
          <span className="sr-only">Voice call</span>
        </Button>
        <Button variant="ghost" size="icon" onClick={() => console.log("Video call")}>
          <Video className="h-4 w-4" />
          <span className="sr-only">Video call</span>
        </Button>
        <Sheet open={infoOpen} onOpenChange={setInfoOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="h-4 w-4" />
              <span className="sr-only">Conversation info</span>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <ChatInfoSheet conversationId={conversationId} />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
