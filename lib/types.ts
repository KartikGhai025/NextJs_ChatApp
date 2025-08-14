export interface User {
  id: string
  name: string
  username?: string
  avatar?: string
  status: "online" | "offline" | "away"
  lastSeen?: Date
  bio?: string
  website?: string
  joinDate?: Date
  isVerified?: boolean
  followersCount?: number
  followingCount?: number
  postsCount?: number
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  content: string
  type: "text" | "image" | "file" | "system"
  timestamp: Date
  status: "sent" | "delivered" | "read"
  replyTo?: string
  metadata?: {
    fileName?: string
    fileSize?: number
    imageUrl?: string
    width?: number
    height?: number
  }
}

export interface Conversation {
  id: string
  type: "direct" | "group"
  name?: string
  participants: string[]
  lastMessage?: Message
  unreadCount: number
  isPinned: boolean
  isMuted: boolean
  isArchived: boolean
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface TypingUser {
  userId: string
  conversationId: string
  timestamp: Date
}

export interface ChatState {
  currentUser: User
  users: Record<string, User>
  conversations: Record<string, Conversation>
  messages: Record<string, Message[]>
  typingUsers: TypingUser[]
  selectedConversationId?: string
}

export interface Story {
  id: string
  userId: string
  type: "image" | "video"
  mediaUrl: string
  duration: number // in seconds
  timestamp: Date
  isViewed: boolean
  reactions?: StoryReaction[]
}

export interface StoryReaction {
  id: string
  userId: string
  emoji: string
  timestamp: Date
}

export interface StoryHighlight {
  id: string
  userId: string
  title: string
  coverImage: string
  stories: string[] // story IDs
  createdAt: Date
}

export interface Post {
  id: string
  userId: string
  content: string
  mediaUrls?: string[]
  timestamp: Date
  likesCount: number
  commentsCount: number
  sharesCount: number
  isLiked: boolean
  isSaved: boolean
  hashtags?: string[]
  mentions?: string[]
}

export interface Comment {
  id: string
  postId: string
  userId: string
  content: string
  timestamp: Date
  likesCount: number
  isLiked: boolean
  parentId?: string // for nested replies
  replies?: Comment[]
}

export interface Notification {
  id: string
  type: "like" | "comment" | "follow" | "mention" | "story_reaction"
  userId: string // who triggered the notification
  targetId?: string // post ID, comment ID, etc.
  content?: string // comment text, mention text, etc.
  timestamp: Date
  isRead: boolean
  metadata?: {
    postId?: string
    commentId?: string
    storyId?: string
    emoji?: string
  }
}

export interface SocialState {
  posts: Record<string, Post>
  comments: Record<string, Comment[]> // postId -> comments
  notifications: Notification[]
  following: string[] // user IDs the current user follows
  followers: string[] // user IDs following the current user
}
