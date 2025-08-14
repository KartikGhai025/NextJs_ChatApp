"use client"

import type React from "react"
import { createContext, useContext, useReducer, useCallback } from "react"
import type { ChatState, Message, User, Story, Post, Comment, Notification } from "@/lib/types"
import { initialChatState } from "@/lib/mock-data"

type ChatAction =
  | { type: "SELECT_CONVERSATION"; conversationId: string }
  | { type: "SEND_MESSAGE"; message: Omit<Message, "id" | "timestamp" | "status"> }
  | { type: "RECEIVE_MESSAGE"; message: Message }
  | { type: "UPDATE_MESSAGE_STATUS"; messageId: string; status: Message["status"] }
  | { type: "ADD_TYPING_USER"; userId: string; conversationId: string }
  | { type: "REMOVE_TYPING_USER"; userId: string; conversationId: string }
  | { type: "UPDATE_USER_STATUS"; userId: string; status: User["status"] }
  | { type: "MARK_CONVERSATION_READ"; conversationId: string }
  | { type: "MARK_NOTIFICATION_READ"; notificationId: string }
  | { type: "MARK_ALL_NOTIFICATIONS_READ" }

interface ChatContextType {
  state: ChatState
  users: Record<string, User>
  stories: Record<string, Story[]>
  posts: Record<string, Post>
  comments: Record<string, Comment[]>
  notifications: Notification[]
  following: string[]
  selectConversation: (conversationId: string) => void
  sendMessage: (content: string, type?: Message["type"], metadata?: Message["metadata"]) => void
  markConversationAsRead: (conversationId: string) => void
  markNotificationAsRead: (notificationId: string) => void
  markAllNotificationsAsRead: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "SELECT_CONVERSATION":
      return {
        ...state,
        selectedConversationId: action.conversationId,
      }

    case "SEND_MESSAGE": {
      const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const newMessage: Message = {
        ...action.message,
        id: messageId,
        timestamp: new Date(),
        status: "sent",
      }

      const conversationMessages = state.messages[action.message.conversationId] || []

      return {
        ...state,
        messages: {
          ...state.messages,
          [action.message.conversationId]: [...conversationMessages, newMessage],
        },
        conversations: {
          ...state.conversations,
          [action.message.conversationId]: {
            ...state.conversations[action.message.conversationId],
            lastMessage: newMessage,
            updatedAt: new Date(),
          },
        },
      }
    }

    case "RECEIVE_MESSAGE": {
      const conversationMessages = state.messages[action.message.conversationId] || []
      const updatedConversation = state.conversations[action.message.conversationId]

      return {
        ...state,
        messages: {
          ...state.messages,
          [action.message.conversationId]: [...conversationMessages, action.message],
        },
        conversations: {
          ...state.conversations,
          [action.message.conversationId]: {
            ...updatedConversation,
            lastMessage: action.message,
            updatedAt: new Date(),
            unreadCount:
              action.message.senderId !== state.currentUser.id
                ? updatedConversation.unreadCount + 1
                : updatedConversation.unreadCount,
          },
        },
      }
    }

    case "UPDATE_MESSAGE_STATUS": {
      const updatedMessages = { ...state.messages }

      Object.keys(updatedMessages).forEach((conversationId) => {
        updatedMessages[conversationId] = updatedMessages[conversationId].map((msg) =>
          msg.id === action.messageId ? { ...msg, status: action.status } : msg,
        )
      })

      return {
        ...state,
        messages: updatedMessages,
      }
    }

    case "ADD_TYPING_USER": {
      const existingTyping = state.typingUsers.find(
        (t) => t.userId === action.userId && t.conversationId === action.conversationId,
      )

      if (existingTyping) return state

      return {
        ...state,
        typingUsers: [
          ...state.typingUsers,
          {
            userId: action.userId,
            conversationId: action.conversationId,
            timestamp: new Date(),
          },
        ],
      }
    }

    case "REMOVE_TYPING_USER":
      return {
        ...state,
        typingUsers: state.typingUsers.filter(
          (t) => !(t.userId === action.userId && t.conversationId === action.conversationId),
        ),
      }

    case "UPDATE_USER_STATUS":
      return {
        ...state,
        users: {
          ...state.users,
          [action.userId]: {
            ...state.users[action.userId],
            status: action.status,
            lastSeen: action.status === "offline" ? new Date() : undefined,
          },
        },
      }

    case "MARK_CONVERSATION_READ":
      return {
        ...state,
        conversations: {
          ...state.conversations,
          [action.conversationId]: {
            ...state.conversations[action.conversationId],
            unreadCount: 0,
          },
        },
      }

    case "MARK_NOTIFICATION_READ":
      return {
        ...state,
        notifications: (state as any).notifications.map((notif: Notification) =>
          notif.id === action.notificationId ? { ...notif, isRead: true } : notif,
        ),
      }

    case "MARK_ALL_NOTIFICATIONS_READ":
      return {
        ...state,
        notifications: (state as any).notifications.map((notif: Notification) => ({ ...notif, isRead: true })),
      }

    default:
      return state
  }
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialChatState)

  const selectConversation = useCallback((conversationId: string) => {
    dispatch({ type: "SELECT_CONVERSATION", conversationId })
    dispatch({ type: "MARK_CONVERSATION_READ", conversationId })
  }, [])

  const sendMessage = useCallback(
    (content: string, type: Message["type"] = "text", metadata?: Message["metadata"]) => {
      if (!state.selectedConversationId) return

      dispatch({
        type: "SEND_MESSAGE",
        message: {
          conversationId: state.selectedConversationId,
          senderId: state.currentUser.id,
          content,
          type,
          metadata,
        },
      })
    },
    [state.selectedConversationId, state.currentUser.id],
  )

  const markConversationAsRead = useCallback((conversationId: string) => {
    dispatch({ type: "MARK_CONVERSATION_READ", conversationId })
  }, [])

  const markNotificationAsRead = useCallback((notificationId: string) => {
    dispatch({ type: "MARK_NOTIFICATION_READ", notificationId })
  }, [])

  const markAllNotificationsAsRead = useCallback(() => {
    dispatch({ type: "MARK_ALL_NOTIFICATIONS_READ" })
  }, [])

  return (
    <ChatContext.Provider
      value={{
        state,
        users: (state as any).users,
        stories: (state as any).stories,
        posts: (state as any).posts,
        comments: (state as any).comments,
        notifications: (state as any).notifications,
        following: (state as any).following,
        selectConversation,
        sendMessage,
        markConversationAsRead,
        markNotificationAsRead,
        markAllNotificationsAsRead,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider")
  }
  return context
}

export function useChatContext() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChatContext must be used within a ChatProvider")
  }
  return context
}

// Export dispatch for advanced usage
export const useChatDispatch = () => {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChatDispatch must be used within a ChatProvider")
  }
  return context
}
