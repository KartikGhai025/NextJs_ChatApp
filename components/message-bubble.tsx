"use client"

import { useState } from "react"
import { Download, Eye, Copy, Reply, MoreVertical, Check, CheckCheck } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Message, User } from "@/lib/types"
import { cn } from "@/lib/utils"

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
  isGrouped: boolean
  isLastInGroup: boolean
  sender?: User
}

export function MessageBubble({ message, isOwn, isGrouped, isLastInGroup, sender }: MessageBubbleProps) {
  const [showMenu, setShowMenu] = useState(false)

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setShowMenu(false)
  }

  const handleReply = () => {
    console.log("Reply to message:", message.id)
    setShowMenu(false)
  }

  const handleDownload = () => {
    console.log("Download file:", message.metadata?.fileName)
  }

  if (message.type === "system") {
    return (
      <div className="flex justify-center my-2">
        <div className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">{message.content}</div>
      </div>
    )
  }

  return (
    <div className={cn("flex gap-2 group", isOwn ? "justify-end" : "justify-start")}>
      {/* Avatar for incoming messages */}
      {!isOwn && !isGrouped && (
        <Avatar className="h-8 w-8 mt-1">
          <AvatarImage src={sender?.avatar || "/placeholder.svg"} />
          <AvatarFallback className="text-xs">
            {sender?.name
              ?.split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase() || "?"}
          </AvatarFallback>
        </Avatar>
      )}

      {/* Spacer for grouped messages */}
      {!isOwn && isGrouped && <div className="w-8" />}

      {/* Message Content */}
      <div className={cn("flex flex-col max-w-[70%]", isOwn && "items-end")}>
        {/* Sender name for incoming group messages */}
        {!isOwn && !isGrouped && (
          <div className="text-xs text-muted-foreground mb-1 px-3">{sender?.name || "Unknown"}</div>
        )}

        {/* Message Bubble */}
        <div
          className={cn(
            "relative rounded-2xl px-4 py-2 max-w-full break-words",
            isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            !isGrouped && isOwn && "rounded-br-md",
            !isGrouped && !isOwn && "rounded-bl-md",
            isLastInGroup && isOwn && "rounded-br-md",
            isLastInGroup && !isOwn && "rounded-bl-md",
          )}
        >
          {/* Text Message */}
          {message.type === "text" && <p className="text-sm whitespace-pre-wrap">{message.content}</p>}

          {/* Image Message */}
          {message.type === "image" && message.metadata?.imageUrl && (
            <div className="space-y-2">
              {message.content && <p className="text-sm whitespace-pre-wrap">{message.content}</p>}
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative cursor-pointer group/image">
                    <img
                      src={message.metadata.imageUrl || "/placeholder.svg"}
                      alt="Shared image"
                      className="rounded-lg max-w-full h-auto"
                      style={{
                        maxWidth: message.metadata.width ? Math.min(message.metadata.width, 300) : 300,
                        maxHeight: message.metadata.height ? Math.min(message.metadata.height, 200) : 200,
                      }}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/image:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <img
                    src={message.metadata.imageUrl || "/placeholder.svg"}
                    alt="Shared image"
                    className="w-full h-auto rounded-lg"
                  />
                </DialogContent>
              </Dialog>
            </div>
          )}

          {/* File Message */}
          {message.type === "file" && message.metadata?.fileName && (
            <div className="flex items-center gap-3 p-2 bg-background/10 rounded-lg">
              <div className="flex-shrink-0 w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center">
                <div className="text-xs font-mono">
                  {message.metadata.fileName.split(".").pop()?.toUpperCase() || "FILE"}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{message.metadata.fileName}</p>
                {message.metadata.fileSize && (
                  <p className="text-xs opacity-70">{formatFileSize(message.metadata.fileSize)}</p>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-current hover:bg-background/20"
                onClick={handleDownload}
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Context Menu */}
          <DropdownMenu open={showMenu} onOpenChange={setShowMenu}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "absolute -top-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity",
                  isOwn ? "-left-8" : "-right-8",
                  showMenu && "opacity-100",
                )}
                onClick={(e) => {
                  e.stopPropagation()
                  setShowMenu(true)
                }}
              >
                <MoreVertical className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isOwn ? "end" : "start"}>
              <DropdownMenuItem onClick={handleCopy}>
                <Copy className="mr-2 h-4 w-4" />
                Copy Message
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleReply}>
                <Reply className="mr-2 h-4 w-4" />
                Reply
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Timestamp and Status */}
        {isLastInGroup && (
          <div className={cn("flex items-center gap-1 mt-1 px-2", isOwn ? "justify-end" : "justify-start")}>
            <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
            {isOwn && (
              <div className="flex-shrink-0">
                {message.status === "read" ? (
                  <CheckCheck className="h-3 w-3 text-blue-500" />
                ) : message.status === "delivered" ? (
                  <CheckCheck className="h-3 w-3 text-muted-foreground" />
                ) : (
                  <Check className="h-3 w-3 text-muted-foreground" />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
