"use client"

import { Phone, PhoneCall, PhoneIncoming, PhoneMissed, Video } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { BottomNavMobile } from "@/components/bottom-nav-mobile"
import { useMobile } from "@/hooks/use-mobile"
import { useChat } from "@/contexts/chat-context"

interface CallRecord {
  id: string
  participantId: string
  type: "incoming" | "outgoing" | "missed"
  callType: "voice" | "video"
  timestamp: Date
  duration?: number
}

const mockCalls: CallRecord[] = [
  {
    id: "call1",
    participantId: "alice",
    type: "outgoing",
    callType: "video",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    duration: 1245, // 20:45
  },
  {
    id: "call2",
    participantId: "bob",
    type: "incoming",
    callType: "voice",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    duration: 892, // 14:52
  },
  {
    id: "call3",
    participantId: "emma",
    type: "missed",
    callType: "voice",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
  },
  {
    id: "call4",
    participantId: "carol",
    type: "outgoing",
    callType: "voice",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    duration: 567, // 9:27
  },
  {
    id: "call5",
    participantId: "david",
    type: "incoming",
    callType: "video",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    duration: 1823, // 30:23
  },
]

export default function CallsPage() {
  const { state } = useChat()
  const isMobile = useMobile()

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (diffInHours < 168) {
      return date.toLocaleDateString([], { weekday: "short" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  const getCallIcon = (call: CallRecord) => {
    if (call.type === "missed") {
      return <PhoneMissed className="h-4 w-4 text-destructive" />
    } else if (call.type === "incoming") {
      return <PhoneIncoming className="h-4 w-4 text-green-500" />
    } else {
      return <PhoneCall className="h-4 w-4 text-muted-foreground" />
    }
  }

  const handleCall = (participantId: string, callType: "voice" | "video") => {
    console.log(`Starting ${callType} call with ${participantId}`)
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background p-4">
        <h1 className="text-2xl font-bold">Calls</h1>
      </div>

      {/* Calls List */}
      <ScrollArea className="flex-1">
        <div className="divide-y divide-border">
          {mockCalls.map((call) => {
            const participant = state.users[call.participantId]
            if (!participant) return null

            return (
              <div key={call.id} className="flex items-center gap-3 p-4 hover:bg-accent">
                {/* Avatar */}
                <Avatar className="h-12 w-12">
                  <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {participant.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                {/* Call Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm truncate">{participant.name}</h3>
                    {getCallIcon(call)}
                    {call.callType === "video" && <Video className="h-3 w-3 text-muted-foreground" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{formatTimestamp(call.timestamp)}</span>
                    {call.duration && (
                      <>
                        <span>•</span>
                        <span>{formatDuration(call.duration)}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Call Actions */}
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleCall(call.participantId, "voice")}
                  >
                    <Phone className="h-4 w-4" />
                    <span className="sr-only">Voice call</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleCall(call.participantId, "video")}
                  >
                    <Video className="h-4 w-4" />
                    <span className="sr-only">Video call</span>
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {mockCalls.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-lg font-semibold mb-2">No calls yet</h3>
            <p className="text-muted-foreground">Your call history will appear here</p>
          </div>
        )}
      </ScrollArea>

      {/* Mobile Bottom Navigation */}
      {isMobile && <BottomNavMobile />}
    </div>
  )
}
