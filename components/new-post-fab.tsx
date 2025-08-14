"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, ImageIcon, Video, Smile } from "lucide-react"
import { useChatContext } from "@/contexts/chat-context"

export function NewPostFAB() {
  const { users } = useChatContext()
  const [isOpen, setIsOpen] = useState(false)
  const [postContent, setPostContent] = useState("")

  const handlePost = () => {
    if (!postContent.trim()) return
    // TODO: Add post creation functionality
    console.log("Creating post:", postContent)
    setPostContent("")
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="icon" className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-40 md:hidden">
          <Plus className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create new post</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={users.current?.avatar || "/placeholder.svg"} />
              <AvatarFallback>{users.current?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-sm">{users.current?.name}</p>
              <p className="text-xs text-muted-foreground">@{users.current?.username}</p>
            </div>
          </div>

          <Textarea
            placeholder="What's on your mind?"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            className="min-h-24 resize-none border-none p-0 text-base focus-visible:ring-0"
          />

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Smile className="h-4 w-4" />
              </Button>
            </div>

            <Button onClick={handlePost} disabled={!postContent.trim()}>
              Post
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
