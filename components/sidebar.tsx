"use client"

import type React from "react"

import { useState, useMemo, useEffect } from "react"
import { Search, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { ConversationItem } from "@/components/conversation-item"
import { ConversationSkeleton } from "@/components/conversation-skeleton"
import { useChat } from "@/contexts/chat-context"

interface SidebarProps {
  selectedConversationId?: string
  onSelectConversation: (conversationId: string) => void
}

export function Sidebar({ selectedConversationId, onSelectConversation }: SidebarProps) {
  const { state } = useChat()
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  // Filter and sort conversations
  const filteredConversations = useMemo(() => {
    const conversations = Object.values(state.conversations)

    // Filter by search query
    const filtered = conversations.filter((conversation) => {
      if (!searchQuery.trim()) return true

      const query = searchQuery.toLowerCase()

      // Search by conversation name (for groups) or participant names (for direct chats)
      if (conversation.type === "group" && conversation.name) {
        return conversation.name.toLowerCase().includes(query)
      }

      // For direct chats, search by participant names
      const participantNames = conversation.participants
        .filter((id) => id !== state.currentUser.id)
        .map((id) => state.users[id]?.name || "")
        .join(" ")
        .toLowerCase()

      return participantNames.includes(query)
    })

    // Sort by pinned first, then by last message timestamp
    return filtered.sort((a, b) => {
      // Pinned conversations first
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1

      // Then by last message timestamp (most recent first)
      const aTime = a.lastMessage?.timestamp?.getTime() || a.updatedAt.getTime()
      const bTime = b.lastMessage?.timestamp?.getTime() || b.updatedAt.getTime()
      return bTime - aTime
    })
  }, [state.conversations, state.users, state.currentUser.id, searchQuery])

  const getConversationName = (conversationId: string) => {
    const conversation = state.conversations[conversationId]
    if (!conversation) return "Unknown"

    if (conversation.type === "group" && conversation.name) {
      return conversation.name
    }

    // For direct chats, use the other participant's name
    const otherParticipant = conversation.participants.find((id) => id !== state.currentUser.id)
    return otherParticipant ? state.users[otherParticipant]?.name || "Unknown" : "Unknown"
  }

  const getConversationAvatar = (conversationId: string) => {
    const conversation = state.conversations[conversationId]
    if (!conversation) return undefined

    if (conversation.type === "group") {
      return conversation.avatar
    }

    // For direct chats, use the other participant's avatar
    const otherParticipant = conversation.participants.find((id) => id !== state.currentUser.id)
    return otherParticipant ? state.users[otherParticipant]?.avatar : undefined
  }

  const handleNewChat = () => {
    // Mock new chat functionality
    console.log("New chat clicked")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setSearchQuery("")
    }
  }

  return (
    <div className="flex h-full flex-col bg-background" role="complementary" aria-label="Conversations sidebar">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarImage
                src={state.currentUser.avatar || "/placeholder.svg"}
                alt={`${state.currentUser.name} avatar`}
              />
              <AvatarFallback>
                {state.currentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-green-500"
              aria-label="Online"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-sm truncate">{state.currentUser.name}</h2>
            <Badge variant="secondary" className="text-xs">
              Online
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={handleNewChat} aria-label="Start new conversation">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 pb-2">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-9"
            aria-label="Search conversations"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1" role="list" aria-label="Conversation list">
        <div className="space-y-1 p-2">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => <ConversationSkeleton key={i} />)
          ) : filteredConversations.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-8 text-center"
              role="status"
              aria-live="polite"
            >
              <div className="text-4xl mb-2" aria-hidden="true">
                💬
              </div>
              <p className="text-sm text-muted-foreground">
                {searchQuery ? "No conversations found" : "No conversations yet"}
              </p>
            </div>
          ) : (
            filteredConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversationId={conversation.id}
                name={getConversationName(conversation.id)}
                avatar={getConversationAvatar(conversation.id)}
                lastMessage={conversation.lastMessage}
                unreadCount={conversation.unreadCount}
                isPinned={conversation.isPinned}
                isMuted={conversation.isMuted}
                isActive={selectedConversationId === conversation.id}
                participants={conversation.participants}
                onClick={() => onSelectConversation(conversation.id)}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
