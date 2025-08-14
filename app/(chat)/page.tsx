"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ChatHeader } from "@/components/chat-header"
import { Messages } from "@/components/messages"
import { Composer } from "@/components/composer"
import { TopNavMobile } from "@/components/top-nav-mobile"
import { useMobile } from "@/hooks/use-mobile"
import { Sheet, SheetContent } from "@/components/ui/sheet"

export default function ChatPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<string>("1")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isMobile = useMobile()

  if (isMobile) {
    return (
      <div className="flex h-screen flex-col bg-background">
        <div className="flex-shrink-0 sticky top-0 z-50 bg-background border-b">
          <TopNavMobile onOpenSidebar={() => setSidebarOpen(true)} selectedConversationId={selectedConversationId} />
        </div>

        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-full p-0">
            <Sidebar
              selectedConversationId={selectedConversationId}
              onSelectConversation={(id) => {
                setSelectedConversationId(id)
                setSidebarOpen(false)
              }}
            />
          </SheetContent>
        </Sheet>

        <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
          {selectedConversationId ? (
            <>
              <div className="flex-shrink-0 sticky top-16 z-40 bg-background border-b">
                <ChatHeader conversationId={selectedConversationId} />
              </div>

              <div className="flex-1 min-h-0 overflow-hidden">
                <Messages conversationId={selectedConversationId} />
              </div>

              <div className="flex-shrink-0 sticky bottom-16 z-40 bg-background border-t">
                <Composer conversationId={selectedConversationId} />
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center p-4">
              <div className="text-center">
                <div className="mb-4 text-6xl">💬</div>
                <h2 className="text-lg font-semibold mb-2">No conversation selected</h2>
                <p className="text-muted-foreground text-sm">Choose a conversation to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <div className="w-80 border-r border-border flex-shrink-0">
        <Sidebar selectedConversationId={selectedConversationId} onSelectConversation={setSelectedConversationId} />
      </div>

      <div className="flex flex-1 flex-col min-h-0">
        {selectedConversationId ? (
          <>
            <div className="flex-shrink-0">
              <ChatHeader conversationId={selectedConversationId} />
            </div>

            <div className="flex-1 min-h-0">
              <Messages conversationId={selectedConversationId} />
            </div>

            <div className="flex-shrink-0">
              <Composer conversationId={selectedConversationId} />
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <div className="mb-4 text-6xl">💬</div>
              <h2 className="mb-2 text-xl font-semibold">Welcome to Chat</h2>
              <p className="text-muted-foreground">Select a conversation or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
