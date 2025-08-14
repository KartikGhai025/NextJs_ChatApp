"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PostCard } from "@/components/post-card"
import { TopNavMobile } from "@/components/top-nav-mobile"
import { Settings, LinkIcon, Calendar, Grid3X3, Heart } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { useChatContext } from "@/contexts/chat-context"
import Link from "next/link"

interface ProfilePageProps {
  params: {
    userId: string
  }
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { users, posts, following } = useChatContext()
  const [isFollowing, setIsFollowing] = useState(following.includes(params.userId))

  const user = users[params.userId]
  const currentUser = users.current
  const isOwnProfile = params.userId === "current"

  // Get user's posts
  const userPosts = Object.values(posts)
    .filter((post) => post.userId === params.userId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  // Get liked posts (mock data for now)
  const likedPosts = Object.values(posts).filter((post) => post.isLiked)

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>User not found</p>
      </div>
    )
  }

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
    // TODO: Implement follow/unfollow functionality
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile top navigation */}
      <div className="md:hidden">
        <TopNavMobile />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <ScrollArea className="flex-1">
          <div className="max-w-4xl mx-auto">
            {/* Profile header */}
            <div className="relative">
              {/* Banner image */}
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 md:h-64">
                <img src="/abstract-gradient-banner.png" alt="Profile banner" className="w-full h-full object-cover" />
              </div>

              {/* Profile info */}
              <div className="px-4 pb-4">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-16 md:-mt-20">
                  <div className="flex flex-col md:flex-row md:items-end md:gap-6">
                    {/* Avatar */}
                    <Avatar className="h-32 w-32 border-4 border-background bg-background">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
                    </Avatar>

                    {/* User info */}
                    <div className="mt-4 md:mt-0 md:mb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <h1 className="text-2xl font-bold">{user.name}</h1>
                        {user.isVerified && (
                          <Badge variant="secondary" className="text-blue-600">
                            ✓
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-2">@{user.username}</p>

                      {user.bio && <p className="text-sm mb-3 max-w-md">{user.bio}</p>}

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        {user.website && (
                          <div className="flex items-center gap-1">
                            <LinkIcon className="h-4 w-4" />
                            <a
                              href={user.website}
                              className="text-blue-600 hover:underline"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {user.website.replace(/^https?:\/\//, "")}
                            </a>
                          </div>
                        )}
                        {user.joinDate && (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>Joined {formatDistanceToNow(user.joinDate, { addSuffix: true })}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2 mt-4 md:mt-0 md:mb-4">
                    {isOwnProfile ? (
                      <Link href="/profile/edit">
                        <Button variant="outline" className="gap-2 bg-transparent">
                          <Settings className="h-4 w-4" />
                          Edit Profile
                        </Button>
                      </Link>
                    ) : (
                      <>
                        <Button variant="outline">Message</Button>
                        <Button
                          onClick={handleFollow}
                          className={isFollowing ? "bg-muted text-muted-foreground hover:bg-muted/80" : ""}
                        >
                          {isFollowing ? "Following" : "Follow"}
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-6 mt-4 pt-4 border-t">
                  <div className="text-center">
                    <p className="font-bold text-lg">{user.postsCount || 0}</p>
                    <p className="text-sm text-muted-foreground">Posts</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-lg">{user.followersCount || 0}</p>
                    <p className="text-sm text-muted-foreground">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-lg">{user.followingCount || 0}</p>
                    <p className="text-sm text-muted-foreground">Following</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile tabs */}
            <Tabs defaultValue="posts" className="px-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="posts" className="gap-2">
                  <Grid3X3 className="h-4 w-4" />
                  Posts
                </TabsTrigger>
                <TabsTrigger value="stories">Stories</TabsTrigger>
                <TabsTrigger value="liked" className="gap-2">
                  <Heart className="h-4 w-4" />
                  Liked
                </TabsTrigger>
              </TabsList>

              <TabsContent value="posts" className="mt-6">
                <div className="space-y-6">
                  {userPosts.length > 0 ? (
                    userPosts.map((post) => <PostCard key={post.id} post={post} />)
                  ) : (
                    <Card className="p-8 text-center">
                      <p className="text-muted-foreground">No posts yet</p>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="stories" className="mt-6">
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">Story highlights will appear here</p>
                </Card>
              </TabsContent>

              <TabsContent value="liked" className="mt-6">
                <div className="space-y-6">
                  {isOwnProfile ? (
                    likedPosts.length > 0 ? (
                      likedPosts.map((post) => <PostCard key={post.id} post={post} />)
                    ) : (
                      <Card className="p-8 text-center">
                        <p className="text-muted-foreground">No liked posts yet</p>
                      </Card>
                    )
                  ) : (
                    <Card className="p-8 text-center">
                      <p className="text-muted-foreground">Liked posts are private</p>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
