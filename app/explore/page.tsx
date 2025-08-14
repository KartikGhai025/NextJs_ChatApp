"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TopNavMobile } from "@/components/top-nav-mobile"
import { Search, TrendingUp, Users, Hash } from "lucide-react"
import { useChatContext } from "@/contexts/chat-context"
import { useRouter } from "next/navigation"
import { useDebounce } from "@/hooks/use-debounce"
import { useMobile } from "@/hooks/use-mobile"

export default function ExplorePage() {
  const { users, posts, following } = useChatContext()
  const router = useRouter()
  const isMobile = useMobile()
  const [searchQuery, setSearchQuery] = useState("")
  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  // Get trending posts (posts with high engagement)
  const trendingPosts = Object.values(posts)
    .sort((a, b) => b.likesCount + b.commentsCount + b.sharesCount - (a.likesCount + a.commentsCount + a.sharesCount))
    .slice(0, 12)

  // Get suggested users (users not followed)
  const suggestedUsers = Object.values(users)
    .filter((user) => user.id !== "current" && !following.includes(user.id))
    .slice(0, 6)

  // Get trending hashtags (mock data)
  const trendingHashtags = [
    { tag: "design", count: 1234 },
    { tag: "photography", count: 987 },
    { tag: "coding", count: 756 },
    { tag: "travel", count: 654 },
    { tag: "food", count: 543 },
    { tag: "books", count: 432 },
  ]

  // Search functionality
  const searchResults = {
    users: debouncedSearchQuery
      ? Object.values(users).filter(
          (user) =>
            user.id !== "current" &&
            (user.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
              user.username?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())),
        )
      : [],
    posts: debouncedSearchQuery
      ? Object.values(posts).filter((post) => post.content.toLowerCase().includes(debouncedSearchQuery.toLowerCase()))
      : [],
    hashtags: debouncedSearchQuery
      ? trendingHashtags.filter((hashtag) => hashtag.tag.toLowerCase().includes(debouncedSearchQuery.toLowerCase()))
      : [],
  }

  const handleUserClick = (userId: string) => {
    router.push(`/profile/${userId}`)
  }

  const handlePostClick = (postId: string) => {
    router.push(`/feed?post=${postId}`)
  }

  const handleHashtagClick = (hashtag: string) => {
    setSearchQuery(`#${hashtag}`)
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {isMobile && (
        <div className="flex-shrink-0 sticky top-0 z-50 bg-background border-b">
          <TopNavMobile />
        </div>
      )}

      <div className="flex-shrink-0 sticky top-16 md:top-0 z-40 bg-background border-b p-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users, posts, hashtags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="pb-20">
            {debouncedSearchQuery ? (
              /* Search Results */
              <div className="max-w-4xl mx-auto p-4">
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="users">Users</TabsTrigger>
                    <TabsTrigger value="posts">Posts</TabsTrigger>
                    <TabsTrigger value="hashtags">Hashtags</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="space-y-6 mt-6">
                    {/* Users Results */}
                    {searchResults.users.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <Users className="h-5 w-5" />
                          Users
                        </h3>
                        <div className="grid gap-3">
                          {searchResults.users.slice(0, 3).map((user) => (
                            <Card
                              key={user.id}
                              className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                              onClick={() => handleUserClick(user.id)}
                            >
                              <div className="flex items-center gap-3">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <p className="font-semibold">{user.name}</p>
                                    {user.isVerified && <Badge variant="secondary">✓</Badge>}
                                  </div>
                                  <p className="text-sm text-muted-foreground">@{user.username}</p>
                                  {user.bio && <p className="text-sm mt-1 line-clamp-1">{user.bio}</p>}
                                </div>
                                <Button variant="outline" size="sm">
                                  {following.includes(user.id) ? "Following" : "Follow"}
                                </Button>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Posts Results */}
                    {searchResults.posts.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Posts</h3>
                        <div className="grid gap-3">
                          {searchResults.posts.slice(0, 3).map((post) => {
                            const author = users[post.userId]
                            return (
                              <Card
                                key={post.id}
                                className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                                onClick={() => handlePostClick(post.id)}
                              >
                                <div className="flex gap-3">
                                  <Avatar className="h-10 w-10">
                                    <AvatarImage src={author?.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>{author?.name[0]}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <p className="font-semibold text-sm">{author?.name}</p>
                                    <p className="text-sm line-clamp-2 mt-1">{post.content}</p>
                                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                      <span>{post.likesCount} likes</span>
                                      <span>{post.commentsCount} comments</span>
                                    </div>
                                  </div>
                                </div>
                              </Card>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Hashtags Results */}
                    {searchResults.hashtags.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <Hash className="h-5 w-5" />
                          Hashtags
                        </h3>
                        <div className="grid gap-2">
                          {searchResults.hashtags.map((hashtag) => (
                            <Card
                              key={hashtag.tag}
                              className="p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                              onClick={() => handleHashtagClick(hashtag.tag)}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-semibold">#{hashtag.tag}</p>
                                  <p className="text-sm text-muted-foreground">{hashtag.count} posts</p>
                                </div>
                                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* No results */}
                    {searchResults.users.length === 0 &&
                      searchResults.posts.length === 0 &&
                      searchResults.hashtags.length === 0 && (
                        <div className="text-center py-12">
                          <p className="text-muted-foreground">No results found for "{debouncedSearchQuery}"</p>
                        </div>
                      )}
                  </TabsContent>

                  <TabsContent value="users" className="mt-6">
                    <div className="grid gap-3">
                      {searchResults.users.map((user) => (
                        <Card
                          key={user.id}
                          className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                          onClick={() => handleUserClick(user.id)}
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={user.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{user.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className="font-semibold">{user.name}</p>
                                {user.isVerified && <Badge variant="secondary">✓</Badge>}
                              </div>
                              <p className="text-sm text-muted-foreground">@{user.username}</p>
                              {user.bio && <p className="text-sm mt-1 line-clamp-1">{user.bio}</p>}
                            </div>
                            <Button variant="outline" size="sm">
                              {following.includes(user.id) ? "Following" : "Follow"}
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="posts" className="mt-6">
                    <div className="grid gap-3">
                      {searchResults.posts.map((post) => {
                        const author = users[post.userId]
                        return (
                          <Card
                            key={post.id}
                            className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                            onClick={() => handlePostClick(post.id)}
                          >
                            <div className="flex gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={author?.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{author?.name[0]}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="font-semibold text-sm">{author?.name}</p>
                                <p className="text-sm line-clamp-2 mt-1">{post.content}</p>
                                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                  <span>{post.likesCount} likes</span>
                                  <span>{post.commentsCount} comments</span>
                                </div>
                              </div>
                            </div>
                          </Card>
                        )
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="hashtags" className="mt-6">
                    <div className="grid gap-2">
                      {searchResults.hashtags.map((hashtag) => (
                        <Card
                          key={hashtag.tag}
                          className="p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                          onClick={() => handleHashtagClick(hashtag.tag)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">#{hashtag.tag}</p>
                              <p className="text-sm text-muted-foreground">{hashtag.count} posts</p>
                            </div>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              /* Explore Content */
              <div className="max-w-4xl mx-auto p-4 space-y-8">
                {/* Trending Posts */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Trending Posts
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {trendingPosts.map((post) => (
                      <Card
                        key={post.id}
                        className="aspect-square cursor-pointer overflow-hidden group hover:opacity-80 transition-opacity"
                        onClick={() => handlePostClick(post.id)}
                      >
                        {post.mediaUrls && post.mediaUrls.length > 0 ? (
                          <img
                            src={post.mediaUrls[0] || "/placeholder.svg"}
                            alt="Post media"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
                            <p className="text-white text-sm text-center line-clamp-4">{post.content}</p>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Suggested People */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Suggested for You
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {suggestedUsers.map((user) => (
                      <Card key={user.id} className="p-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold">{user.name}</p>
                              {user.isVerified && <Badge variant="secondary">✓</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">@{user.username}</p>
                            {user.bio && <p className="text-sm mt-1 line-clamp-1">{user.bio}</p>}
                            <p className="text-xs text-muted-foreground mt-1">{user.followersCount} followers</p>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => handleUserClick(user.id)}>
                            View
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Trending Hashtags */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Hash className="h-5 w-5" />
                    Trending Hashtags
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {trendingHashtags.map((hashtag) => (
                      <Card
                        key={hashtag.tag}
                        className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={() => handleHashtagClick(hashtag.tag)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">#{hashtag.tag}</p>
                            <p className="text-sm text-muted-foreground">{hashtag.count} posts</p>
                          </div>
                          <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
