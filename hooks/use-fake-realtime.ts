"use client"

import { useEffect, useRef } from "react"
import { useChat } from "@/contexts/chat-context"
import { mockUsers } from "@/lib/mock-data"
import type { Message } from "@/lib/types"

export function useFakeRealtime() {
  const { state } = useChat()
  const intervalRef = useRef<NodeJS.Timeout>()
  const typingTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    // Simulate random incoming messages
    intervalRef.current = setInterval(() => {
      // Random chance of receiving a message (10% every 10 seconds)
      if (Math.random() < 0.1) {
        const conversationIds = Object.keys(state.conversations)
        const randomConversationId = conversationIds[Math.floor(Math.random() * conversationIds.length)]
        const conversation = state.conversations[randomConversationId]

        if (conversation) {
          // Pick a random participant (not current user)
          const otherParticipants = conversation.participants.filter((id) => id !== state.currentUser.id)
          if (otherParticipants.length > 0) {
            const randomSender = otherParticipants[Math.floor(Math.random() * otherParticipants.length)]

            const sampleMessages = [
              "Hey, how's it going?",
              "Just checking in!",
              "Did you see the news?",
              "Let's catch up soon",
              "Hope you're having a great day!",
              "Quick question for you",
              "Thanks for earlier!",
              "Looking forward to our meeting",
            ]

            const randomMessage = sampleMessages[Math.floor(Math.random() * sampleMessages.length)]

            const newMessage: Message = {
              id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              conversationId: randomConversationId,
              senderId: randomSender,
              content: randomMessage,
              type: "text",
              timestamp: new Date(),
              status: "delivered",
            }

            // Dispatch the message (would need access to dispatch)
            // For now, this is a placeholder for the real implementation
            console.log("Would receive message:", newMessage)
          }
        }
      }
    }, 10000) // Check every 10 seconds

    // Simulate typing indicators
    const simulateTyping = () => {
      if (Math.random() < 0.05) {
        // 5% chance every 5 seconds
        const conversationIds = Object.keys(state.conversations)
        const randomConversationId = conversationIds[Math.floor(Math.random() * conversationIds.length)]
        const conversation = state.conversations[randomConversationId]

        if (conversation) {
          const otherParticipants = conversation.participants.filter((id) => id !== state.currentUser.id)
          if (otherParticipants.length > 0) {
            const randomUser = otherParticipants[Math.floor(Math.random() * otherParticipants.length)]

            // Add typing indicator
            console.log(`${mockUsers[randomUser]?.name} is typing in ${randomConversationId}`)

            // Remove typing indicator after 3 seconds
            setTimeout(() => {
              console.log(`${mockUsers[randomUser]?.name} stopped typing`)
            }, 3000)
          }
        }
      }
    }

    typingTimeoutRef.current = setInterval(simulateTyping, 5000) // Check every 5 seconds

    // Simulate user status changes
    const statusInterval = setInterval(() => {
      if (Math.random() < 0.1) {
        // 10% chance every 30 seconds
        const userIds = Object.keys(mockUsers).filter((id) => id !== "current")
        const randomUserId = userIds[Math.floor(Math.random() * userIds.length)]
        const statuses: Array<"online" | "away" | "offline"> = ["online", "away", "offline"]
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]

        console.log(`${mockUsers[randomUserId]?.name} is now ${randomStatus}`)
      }
    }, 30000) // Check every 30 seconds

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (typingTimeoutRef.current) clearInterval(typingTimeoutRef.current)
      clearInterval(statusInterval)
    }
  }, [state.conversations, state.currentUser.id])
}
