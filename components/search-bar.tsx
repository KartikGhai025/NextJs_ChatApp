"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, X, Clock, TrendingUp } from "lucide-react"
import { useChatContext } from "@/contexts/chat-context"
import { useRouter } from "next/navigation"
import { useDebounce } from "@/hooks/use-debounce"

interface SearchBarProps {
  onClose?: () => void
  autoFocus?: boolean
}

export function SearchBar({ onClose, autoFocus = false }: SearchBarProps) {
  const { users, posts } = useChatContext()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [recentSearches, setRecentSearches] = useState<string[]>(["design inspiration", "photography tips", "alice_j"])
  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  const searchResults = {
    users: debouncedSearchQuery
      ? Object.values(users)
          .filter(
            (user) =>
              user.id !== "current" &&
              (user.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
                user.username?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())),
          )
          .slice(0, 5)
      : [],
    posts: debouncedSearchQuery
      ? Object.values(posts)
          .filter((post) => post.content.toLowerCase().includes(debouncedSearchQuery.toLowerCase()))
          .slice(0, 3)
      : [],
  }

  const trendingSearches = ["design", "photography", "coding", "travel", "food"]

  const handleUserClick = (userId: string) => {
    router.push(`/profile/${userId}`)
    onClose?.()
  }

  const handlePostClick = (postId: string) => {
    router.push(`/feed?post=${postId}`)
    onClose?.()
  }

  const handleRecentSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleTrendingSearch = (query: string) => {
    setSearchQuery(query)
  }

  const clearSearch = () => {
    setSearchQuery("")
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search users, posts, hashtags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-10"
          autoFocus={autoFocus}
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
            onClick={clearSearch}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Search Results or Suggestions */}
      {searchQuery ? (
        debouncedSearchQuery && (
          <Card className="mt-2 p-4 max-h-96 overflow-y-auto">
            {/* Users Results */}
            {searchResults.users.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-2 text-muted-foreground">Users</h3>
                <div className="space-y-2">
                  {searchResults.users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer"
                      onClick={() => handleUserClick(user.id)}
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm">{user.name}</p>
                          {user.isVerified && (
                            <Badge variant="secondary" className="text-xs">
                              ✓
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">@{user.username}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Posts Results */}
            {searchResults.posts.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2 text-muted-foreground">Posts</h3>
                <div className="space-y-2">
                  {searchResults.posts.map((post) => {
                    const author = users[post.userId]
                    return (
                      <div
                        key={post.id}
                        className="p-2 rounded-lg hover:bg-muted cursor-pointer"
                        onClick={() => handlePostClick(post.id)}
                      >
                        <div className="flex gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={author?.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">{author?.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-xs font-medium">{author?.name}</p>
                            <p className="text-xs line-clamp-2 text-muted-foreground">{post.content}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* No Results */}
            {searchResults.users.length === 0 && searchResults.posts.length === 0 && (
              <div className="text-center py-4">
                <p className="text-sm text-muted-foreground">No results found for "{debouncedSearchQuery}"</p>
              </div>
            )}
          </Card>
        )
      ) : (
        <Card className="mt-2 p-4">
          {/* Recent Searches */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2 text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Recent
            </h3>
            <div className="space-y-1">
              {recentSearches.map((search, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-muted cursor-pointer"
                  onClick={() => handleRecentSearch(search)}
                >
                  <span className="text-sm">{search}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Searches */}
          <div>
            <h3 className="text-sm font-semibold mb-2 text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Trending
            </h3>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((search, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs bg-transparent"
                  onClick={() => handleTrendingSearch(search)}
                >
                  #{search}
                </Button>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
