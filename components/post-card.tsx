"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { AnimatedLikeButton, AnimatedSaveButton } from "@/components/animated-button"
import { MessageCircle, Share, MoreHorizontal, Send } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { useChatContext } from "@/contexts/chat-context"
import type { Post } from "@/lib/types"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const { users, comments } = useChatContext()
  const [isLiked, setIsLiked] = useState(post.isLiked)
  const [isSaved, setIsSaved] = useState(post.isSaved)
  const [likesCount, setLikesCount] = useState(post.likesCount)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState("")

  const user = users[post.userId]
  const postComments = comments[post.id] || []

  if (!user) return null

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
  }

  const handleComment = () => {
    if (!commentText.trim()) return
    // TODO: Add comment functionality
    console.log("Adding comment:", commentText)
    setCommentText("")
  }

  const renderContent = (content: string) => {
    return content.split(" ").map((word, index) => {
      if (word.startsWith("#")) {
        return (
          <span key={index} className="text-blue-600 hover:underline cursor-pointer">
            {word}{" "}
          </span>
        )
      }
      if (word.startsWith("@")) {
        return (
          <span key={index} className="text-blue-600 hover:underline cursor-pointer">
            {word}{" "}
          </span>
        )
      }
      return word + " "
    })
  }

  return (
    <Card className="w-full max-w-2xl mx-auto transition-all duration-200 hover:shadow-md" role="article">
      {/* Post header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={`${user.name}'s avatar`} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm">{user.name}</p>
              {user.isVerified && (
                <span className="text-blue-500" aria-label="Verified user">
                  ✓
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">@{user.username}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <time className="text-xs text-muted-foreground" dateTime={post.timestamp.toISOString()}>
            {formatDistanceToNow(post.timestamp, { addSuffix: true })}
          </time>
          <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="More options">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Post content */}
      <div className="px-4 pb-3">
        <p className="text-sm leading-relaxed">{renderContent(post.content)}</p>
      </div>

      {/* Post media */}
      {post.mediaUrls && post.mediaUrls.length > 0 && (
        <div className="px-4 pb-3">
          {post.mediaUrls.length === 1 ? (
            <img
              src={post.mediaUrls[0] || "/placeholder.svg"}
              alt="Post media"
              className="w-full rounded-lg object-cover max-h-96 transition-transform duration-200 hover:scale-[1.02]"
            />
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {post.mediaUrls.slice(0, 4).map((url, index) => (
                <img
                  key={index}
                  src={url || "/placeholder.svg"}
                  alt={`Post media ${index + 1}`}
                  className="w-full rounded-lg object-cover aspect-square transition-transform duration-200 hover:scale-105"
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Post actions */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AnimatedLikeButton isLiked={isLiked} likesCount={likesCount} onToggle={handleLike} />
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 transition-colors duration-200 hover:text-blue-600"
              onClick={() => setShowComments(!showComments)}
              aria-label={showComments ? "Hide comments" : "Show comments"}
              aria-expanded={showComments}
            >
              <MessageCircle className="h-5 w-5" />
              <span className="text-sm">{post.commentsCount}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 transition-colors duration-200 hover:text-green-600"
              aria-label="Share post"
            >
              <Share className="h-5 w-5" />
              <span className="text-sm">{post.sharesCount}</span>
            </Button>
          </div>
          <AnimatedSaveButton isSaved={isSaved} onToggle={handleSave} />
        </div>
      </div>

      {/* Comments section */}
      {showComments && (
        <>
          <Separator />
          <div className="p-4 space-y-4" role="region" aria-label="Comments">
            {/* Comment input */}
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={users.current?.avatar || "/placeholder.svg"} alt="Your avatar" />
                <AvatarFallback>{users.current?.name?.[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1"
                  onKeyDown={(e) => e.key === "Enter" && handleComment()}
                  aria-label="Write a comment"
                />
                <Button size="icon" onClick={handleComment} aria-label="Post comment">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Comments list */}
            <div className="space-y-3">
              {postComments.map((comment) => {
                const commentUser = users[comment.userId]
                if (!commentUser) return null

                return (
                  <div key={comment.id} className="flex gap-3" role="article">
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={commentUser.avatar || "/placeholder.svg"}
                        alt={`${commentUser.name}'s avatar`}
                      />
                      <AvatarFallback>{commentUser.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="bg-muted rounded-lg p-3 transition-colors duration-200 hover:bg-muted/80">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-sm">{commentUser.name}</p>
                          <time className="text-xs text-muted-foreground" dateTime={comment.timestamp.toISOString()}>
                            {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                          </time>
                        </div>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`gap-1 text-xs transition-colors duration-200 ${
                            comment.isLiked ? "text-red-500" : "hover:text-red-500"
                          }`}
                          aria-label={comment.isLiked ? "Unlike comment" : "Like comment"}
                        >
                          <span className={comment.isLiked ? "animate-pulse" : ""}>❤️</span>
                          {comment.likesCount > 0 && comment.likesCount}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs" aria-label="Reply to comment">
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}
    </Card>
  )
}
