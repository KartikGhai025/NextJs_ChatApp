"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus } from "lucide-react"
import { StoryViewer } from "./story-viewer"
import { useChatContext } from "@/contexts/chat-context"

export function StoriesBar() {
  const { users, stories } = useChatContext()
  const [selectedStory, setSelectedStory] = useState<{ userId: string; storyIndex: number } | null>(null)

  // Get users who have stories
  const usersWithStories = Object.keys(stories).filter((userId) => stories[userId] && stories[userId].length > 0)

  const handleStoryClick = (userId: string) => {
    setSelectedStory({ userId, storyIndex: 0 })
  }

  const handleNextStory = () => {
    if (!selectedStory) return

    const userStories = stories[selectedStory.userId] || []
    const nextIndex = selectedStory.storyIndex + 1

    if (nextIndex < userStories.length) {
      setSelectedStory({ ...selectedStory, storyIndex: nextIndex })
    } else {
      // Move to next user's stories
      const currentUserIndex = usersWithStories.indexOf(selectedStory.userId)
      const nextUserIndex = currentUserIndex + 1

      if (nextUserIndex < usersWithStories.length) {
        const nextUserId = usersWithStories[nextUserIndex]
        setSelectedStory({ userId: nextUserId, storyIndex: 0 })
      } else {
        setSelectedStory(null)
      }
    }
  }

  const handlePrevStory = () => {
    if (!selectedStory) return

    const prevIndex = selectedStory.storyIndex - 1

    if (prevIndex >= 0) {
      setSelectedStory({ ...selectedStory, storyIndex: prevIndex })
    } else {
      // Move to previous user's stories
      const currentUserIndex = usersWithStories.indexOf(selectedStory.userId)
      const prevUserIndex = currentUserIndex - 1

      if (prevUserIndex >= 0) {
        const prevUserId = usersWithStories[prevUserIndex]
        const prevUserStories = stories[prevUserId] || []
        setSelectedStory({ userId: prevUserId, storyIndex: prevUserStories.length - 1 })
      }
    }
  }

  return (
    <>
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <ScrollArea className="w-full">
          <div className="flex gap-4 p-4">
            {/* Your Story */}
            <div className="flex flex-col items-center gap-2 min-w-0">
              <div className="relative">
                <Avatar className="h-16 w-16 ring-2 ring-muted">
                  <AvatarImage src={users.current?.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{users.current?.name?.[0]}</AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-primary text-primary-foreground"
                  onClick={() => {
                    /* TODO: Open story creation */
                  }}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <span className="text-xs text-center truncate w-16">Your Story</span>
            </div>

            {/* Other Users' Stories */}
            {usersWithStories.map((userId) => {
              const user = users[userId]
              const userStories = stories[userId] || []
              const hasUnviewedStories = userStories.some((story) => !story.isViewed)

              if (!user || userId === "current") return null

              return (
                <div
                  key={userId}
                  className="flex flex-col items-center gap-2 min-w-0 cursor-pointer"
                  onClick={() => handleStoryClick(userId)}
                >
                  <Avatar
                    className={`h-16 w-16 ring-2 ${
                      hasUnviewedStories ? "ring-gradient-to-r from-pink-500 to-orange-500" : "ring-muted"
                    }`}
                  >
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-center truncate w-16">{user.name.split(" ")[0]}</span>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </div>

      {selectedStory && (
        <StoryViewer
          userId={selectedStory.userId}
          storyIndex={selectedStory.storyIndex}
          onClose={() => setSelectedStory(null)}
          onNext={handleNextStory}
          onPrev={handlePrevStory}
        />
      )}
    </>
  )
}
