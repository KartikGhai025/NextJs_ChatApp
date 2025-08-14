"use client"

import { Download, ExternalLink } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useChat } from "@/contexts/chat-context"
import { cn } from "@/lib/utils"

interface ChatInfoSheetProps {
  conversationId: string
}

export function ChatInfoSheet({ conversationId }: ChatInfoSheetProps) {
  const { state } = useChat()

  const conversation = state.conversations[conversationId]
  const messages = state.messages[conversationId] || []

  if (!conversation) return null

  const participants = conversation.participants.map((id) => state.users[id]).filter(Boolean)
  const mediaMessages = messages.filter((msg) => msg.type === "image")
  const fileMessages = messages.filter((msg) => msg.type === "file")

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

  return (
    <div className="flex h-full flex-col">
      <SheetHeader className="pb-4">
        <SheetTitle>Conversation Info</SheetTitle>
      </SheetHeader>

      <ScrollArea className="flex-1">
        <div className="space-y-6">
          {/* Conversation Header */}
          <div className="text-center">
            <Avatar className="h-20 w-20 mx-auto mb-3">
              <AvatarImage src={getConversationAvatar() || "/placeholder.svg"} />
              <AvatarFallback className="text-lg">
                {getConversationName()
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-lg font-semibold">{getConversationName()}</h3>
            <p className="text-sm text-muted-foreground">
              {conversation.type === "group" ? `${participants.length} members` : "Direct message"}
            </p>
          </div>

          <Separator />

          {/* Participants */}
          <div>
            <h4 className="font-medium mb-3">{conversation.type === "group" ? "Members" : "Participant"}</h4>
            <div className="space-y-2">
              {participants.map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background",
                        user.status === "online" && "bg-green-500",
                        user.status === "away" && "bg-yellow-500",
                        user.status === "offline" && "bg-gray-400",
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">
                      {user.name}
                      {user.id === state.currentUser.id && " (You)"}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">{user.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Shared Media */}
          {mediaMessages.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium">Shared Media</h4>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {mediaMessages.slice(0, 6).map((message) => (
                  <div key={message.id} className="aspect-square relative group cursor-pointer">
                    <img
                      src={message.metadata?.imageUrl || "/placeholder.svg"}
                      alt="Shared media"
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <ExternalLink className="h-4 w-4 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mediaMessages.length > 0 && fileMessages.length > 0 && <Separator />}

          {/* Shared Files */}
          {fileMessages.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium">Shared Files</h4>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
              <div className="space-y-2">
                {fileMessages.slice(0, 5).map((message) => (
                  <div key={message.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent">
                    <div className="flex-shrink-0 w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-xs font-mono">
                        {message.metadata?.fileName?.split(".").pop()?.toUpperCase() || "FILE"}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{message.metadata?.fileName}</p>
                      <p className="text-xs text-muted-foreground">
                        {message.metadata?.fileSize && `${(message.metadata.fileSize / 1024 / 1024).toFixed(1)} MB`}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
