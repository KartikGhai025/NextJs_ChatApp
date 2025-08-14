"use client"

import { useState, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send } from "lucide-react"
import { useChatContext } from "@/contexts/chat-context"
import { formatDistanceToNow } from "date-fns"

interface StoryViewerProps {
  userId: string
  storyIndex: number
  onClose: () => void
  onNext: () => void
  onPrev: () => void
}

export function StoryViewer({ userId, storyIndex, onClose, onNext, onPrev }: StoryViewerProps) {
  const { users, stories } = useChatContext()
  const [progress, setProgress] = useState(0)
  const [replyText, setReplyText] = useState("")

  const user = users[userId]
  const userStories = stories[userId] || []
  const currentStory = userStories[storyIndex]

  useEffect(() => {
    if (!currentStory) return

    const duration = currentStory.duration * 1000 // Convert to milliseconds
    const interval = 50 // Update every 50ms for smooth animation

    setProgress(0)

    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (interval / duration) * 100
        if (newProgress >= 100) {
          clearInterval(timer)
          onNext()
          return 100
        }
        return newProgress
      })
    }, interval)

    return () => clearInterval(timer)
  }, [currentStory, onNext])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onClose, onNext, onPrev])

  if (!user || !currentStory) return null

  const handleReaction = (emoji: string) => {
    // TODO: Add reaction to story
    console.log(`Reacted with ${emoji} to story ${currentStory.id}`)
  }

  const handleReply = () => {
    if (!replyText.trim()) return
    // TODO: Send reply to story
    console.log(`Reply to story: ${replyText}`)
    setReplyText("")
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Progress bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
        {userStories.map((_, index) => (
          <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{
                width: index < storyIndex ? "100%" : index === storyIndex ? `${progress}%` : "0%",
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10 mt-6">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar || "/placeholder.svg"} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-white font-medium text-sm">{user.name}</p>
            <p className="text-white/70 text-xs">{formatDistanceToNow(currentStory.timestamp, { addSuffix: true })}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Story content */}
      <div className="relative h-full flex items-center justify-center">
        <img
          src={currentStory.mediaUrl || "/placeholder.svg"}
          alt="Story"
          className="max-h-full max-w-full object-contain"
        />

        {/* Navigation areas */}
        <button className="absolute left-0 top-0 w-1/3 h-full z-10" onClick={onPrev} aria-label="Previous story" />
        <button className="absolute right-0 top-0 w-1/3 h-full z-10" onClick={onNext} aria-label="Next story" />
      </div>

      {/* Bottom actions */}
      <div className="absolute bottom-4 left-4 right-4 z-10">
        {/* Quick reactions */}
        <div className="flex justify-center gap-4 mb-4">
          {["❤️", "😂", "😮", "😢", "👏"].map((emoji) => (
            <Button
              key={emoji}
              variant="ghost"
              size="icon"
              className="text-2xl hover:bg-white/20 h-12 w-12"
              onClick={() => handleReaction(emoji)}
            >
              {emoji}
            </Button>
          ))}
        </div>

        {/* Reply input */}
        <div className="flex gap-2">
          <Input
            placeholder="Reply to story..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
            onKeyDown={(e) => e.key === "Enter" && handleReply()}
          />
          <Button size="icon" className="bg-white/20 hover:bg-white/30 text-white" onClick={handleReply}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
