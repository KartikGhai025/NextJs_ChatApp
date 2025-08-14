"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, Bookmark, UserPlus, UserCheck } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnimatedLikeButtonProps {
  isLiked: boolean
  likesCount: number
  onToggle: () => void
  className?: string
}

export function AnimatedLikeButton({ isLiked, likesCount, onToggle, className }: AnimatedLikeButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleClick = () => {
    setIsAnimating(true)
    onToggle()
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn(
        "gap-2 transition-all duration-200",
        isLiked ? "text-red-500 hover:text-red-600" : "hover:text-red-500",
        isAnimating && "animate-pulse",
        className,
      )}
      onClick={handleClick}
      aria-label={isLiked ? "Unlike post" : "Like post"}
    >
      <Heart
        className={cn(
          "h-5 w-5 transition-all duration-200",
          isLiked ? "fill-current scale-110" : "",
          isAnimating && "animate-bounce",
        )}
      />
      <span className="text-sm">{likesCount}</span>
    </Button>
  )
}

interface AnimatedSaveButtonProps {
  isSaved: boolean
  onToggle: () => void
  className?: string
}

export function AnimatedSaveButton({ isSaved, onToggle, className }: AnimatedSaveButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleClick = () => {
    setIsAnimating(true)
    onToggle()
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn(
        "transition-all duration-200",
        isSaved ? "text-blue-600 hover:text-blue-700" : "hover:text-blue-600",
        isAnimating && "animate-pulse",
        className,
      )}
      onClick={handleClick}
      aria-label={isSaved ? "Unsave post" : "Save post"}
    >
      <Bookmark
        className={cn(
          "h-5 w-5 transition-all duration-200",
          isSaved ? "fill-current scale-110" : "",
          isAnimating && "animate-bounce",
        )}
      />
    </Button>
  )
}

interface AnimatedFollowButtonProps {
  isFollowing: boolean
  onToggle: () => void
  className?: string
}

export function AnimatedFollowButton({ isFollowing, onToggle, className }: AnimatedFollowButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleClick = () => {
    setIsAnimating(true)
    onToggle()
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <Button
      variant={isFollowing ? "secondary" : "default"}
      size="sm"
      className={cn("gap-2 transition-all duration-200", isAnimating && "animate-pulse", className)}
      onClick={handleClick}
      aria-label={isFollowing ? "Unfollow user" : "Follow user"}
    >
      {isFollowing ? (
        <>
          <UserCheck className="h-4 w-4" />
          Following
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4" />
          Follow
        </>
      )}
    </Button>
  )
}
