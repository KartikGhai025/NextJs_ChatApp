"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { User } from "@/lib/types"
import { cn } from "@/lib/utils"

interface TypingIndicatorProps {
  users: User[]
}

export function TypingIndicator({ users }: TypingIndicatorProps) {
  if (users.length === 0) return null

  const getTypingText = () => {
    if (users.length === 1) {
      return `${users[0].name} is typing...`
    } else if (users.length === 2) {
      return `${users[0].name} and ${users[1].name} are typing...`
    } else {
      return `${users[0].name} and ${users.length - 1} others are typing...`
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Avatar className="h-8 w-8">
        <AvatarImage src={users[0].avatar || "/placeholder.svg"} />
        <AvatarFallback className="text-xs">
          {users[0].name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase() || "?"}
        </AvatarFallback>
      </Avatar>

      <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2">
        <div className="flex items-center gap-1">
          <span className="text-sm text-muted-foreground">{getTypingText()}</span>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={cn("w-1 h-1 bg-muted-foreground rounded-full animate-pulse", `animation-delay-${i * 200}ms`)}
                style={{
                  animationDelay: `${i * 200}ms`,
                  animationDuration: "1.4s",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
