"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { MessageBubble } from "@/components/message-bubble"
import { MessageSkeleton } from "@/components/message-skeleton"
import { TypingIndicator } from "@/components/typing-indicator"
import { useChat } from "@/contexts/chat-context"
import { useFakeRealtime } from "@/hooks/use-fake-realtime"
import { cn } from "@/lib/utils"

interface MessagesProps {
  conversationId: string
}

export function Messages({ conversationId }: MessagesProps) {
  const { state } = useChat()
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const [showScrollButton, setShowScrollButton] = useState(false)
  const [hasNewMessages, setHasNewMessages] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Enable fake realtime simulation
  useFakeRealtime()

  const messages = state.messages[conversationId] || []
  const typingUsers = state.typingUsers.filter((t) => t.conversationId === conversationId)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [conversationId])

  // Group messages by date
  const groupedMessages = messages.reduce(
    (groups, message) => {
      const date = message.timestamp.toDateString()
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(message)
      return groups
    },
    {} as Record<string, typeof messages>,
  )

  const formatDateSeparator = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Today"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday"
    } else {
      return date.toLocaleDateString([], {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }
  }

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
        setShowScrollButton(false)
        setHasNewMessages(false)
      }
    }
  }

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
    const isNearBottom = scrollHeight - scrollTop - clientHeight < 100
    setShowScrollButton(!isNearBottom)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "End") {
      e.preventDefault()
      scrollToBottom()
    }
  }

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    const timer = setTimeout(() => {
      if (scrollAreaRef.current) {
        const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
        if (scrollContainer) {
          const { scrollTop, scrollHeight, clientHeight } = scrollContainer
          const isNearBottom = scrollHeight - scrollTop - clientHeight < 100

          if (isNearBottom) {
            scrollToBottom()
          } else {
            setHasNewMessages(true)
          }
        }
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [messages.length])

  // Initial scroll to bottom
  useEffect(() => {
    scrollToBottom()
  }, [conversationId])

  if (isLoading) {
    return (
      <div className="h-full p-4 space-y-4 overflow-y-auto" role="log" aria-label="Loading messages" aria-live="polite">
        {Array.from({ length: 5 }).map((_, i) => (
          <MessageSkeleton key={i} isOwn={i % 3 === 0} />
        ))}
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="flex h-full items-center justify-center" role="status" aria-live="polite">
        <div className="text-center">
          <div className="text-4xl mb-4" aria-hidden="true">
            💬
          </div>
          <h3 className="text-lg font-semibold mb-2">Start the conversation</h3>
          <p className="text-muted-foreground">Send a message to get things started!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full flex flex-col" onKeyDown={handleKeyDown}>
      <ScrollArea
        ref={scrollAreaRef}
        className="h-full"
        onScrollCapture={handleScroll}
        role="log"
        aria-label="Messages"
        aria-live="polite"
      >
        <div className="space-y-4 p-4">
          {Object.entries(groupedMessages).map(([date, dateMessages]) => (
            <div key={date}>
              {/* Date Separator */}
              <div
                className="flex items-center justify-center my-4"
                role="separator"
                aria-label={formatDateSeparator(date)}
              >
                <Separator className="flex-1" />
                <div className="mx-4 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                  {formatDateSeparator(date)}
                </div>
                <Separator className="flex-1" />
              </div>

              {/* Messages for this date */}
              <div className="space-y-2">
                {dateMessages.map((message, index) => {
                  const prevMessage = index > 0 ? dateMessages[index - 1] : null
                  const nextMessage = index < dateMessages.length - 1 ? dateMessages[index + 1] : null

                  const isGrouped =
                    prevMessage?.senderId === message.senderId &&
                    message.timestamp.getTime() - prevMessage.timestamp.getTime() < 5 * 60 * 1000 // 5 minutes

                  const isLastInGroup =
                    !nextMessage ||
                    nextMessage.senderId !== message.senderId ||
                    nextMessage.timestamp.getTime() - message.timestamp.getTime() >= 5 * 60 * 1000

                  return (
                    <MessageBubble
                      key={message.id}
                      message={message}
                      isOwn={message.senderId === state.currentUser.id}
                      isGrouped={isGrouped}
                      isLastInGroup={isLastInGroup}
                      sender={state.users[message.senderId]}
                    />
                  )
                })}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {typingUsers.length > 0 && (
            <div className="flex justify-start" role="status" aria-live="polite">
              <TypingIndicator users={typingUsers.map((t) => state.users[t.userId]).filter(Boolean)} />
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Scroll to Bottom Button */}
      {showScrollButton && (
        <div className="absolute bottom-4 right-4">
          <Button
            size="icon"
            className={cn(
              "h-10 w-10 rounded-full shadow-lg transition-all hover:scale-105 focus-visible:scale-105",
              hasNewMessages && "bg-primary text-primary-foreground animate-pulse",
            )}
            onClick={scrollToBottom}
            aria-label="Scroll to bottom"
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* New Messages Indicator */}
      {hasNewMessages && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full shadow-lg animate-bounce"
            onClick={scrollToBottom}
            aria-label="New messages available, click to scroll down"
          >
            New messages
          </Button>
        </div>
      )}
    </div>
  )
}
