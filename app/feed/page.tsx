"use client"

import { StoriesBar } from "@/components/stories-bar"
import { PostCard } from "@/components/post-card"
import { NewPostFAB } from "@/components/new-post-fab"
import { TopNavMobile } from "@/components/top-nav-mobile"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useChatContext } from "@/contexts/chat-context"
import { useMobile } from "@/hooks/use-mobile"

export default function FeedPage() {
  const { posts } = useChatContext()
  const isMobile = useMobile()

  // Sort posts by timestamp (newest first)
  const sortedPosts = Object.values(posts).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return (
    <div className="flex h-screen flex-col bg-background">
      {isMobile && (
        <div className="flex-shrink-0 sticky top-0 z-50 bg-background border-b">
          <TopNavMobile />
        </div>
      )}

      <div className="flex-shrink-0 sticky top-16 md:top-0 z-40 bg-background border-b">
        <StoriesBar />
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="max-w-2xl mx-auto p-4 space-y-6 pb-20">
            {sortedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {/* Load more placeholder */}
            <div className="text-center py-8">
              <p className="text-muted-foreground">You're all caught up!</p>
              <p className="text-sm text-muted-foreground mt-2">Pull to refresh for new posts</p>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Floating Action Button */}
      <NewPostFAB />
    </div>
  )
}
