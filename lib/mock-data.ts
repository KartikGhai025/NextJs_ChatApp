import type { User, Conversation, Message, ChatState, Story, Post, Comment, Notification } from "./types"

// Mock users
export const mockUsers: Record<string, User> = {
  current: {
    id: "current",
    name: "You",
    username: "you",
    avatar: "/generic-user-avatar.png",
    status: "online",
    bio: "Living life one day at a time ✨",
    followersCount: 234,
    followingCount: 189,
    postsCount: 42,
    joinDate: new Date(2023, 0, 15),
  },
  alice: {
    id: "alice",
    name: "Alice Johnson",
    username: "alice_j",
    avatar: "/professional-woman-headshot.png",
    status: "online",
    bio: "Product Designer | Coffee enthusiast ☕",
    isVerified: true,
    followersCount: 1234,
    followingCount: 567,
    postsCount: 89,
    joinDate: new Date(2022, 5, 10),
  },
  bob: {
    id: "bob",
    name: "Bob Smith",
    username: "bobsmith",
    avatar: "/casual-man-headshot.png",
    status: "away",
    lastSeen: new Date(Date.now() - 1000 * 60 * 15),
    bio: "Developer | Tech enthusiast 💻",
    followersCount: 456,
    followingCount: 234,
    postsCount: 67,
    joinDate: new Date(2022, 8, 22),
  },
  carol: {
    id: "carol",
    name: "Carol Davis",
    username: "carol_d",
    avatar: "/business-woman-headshot.png",
    status: "online",
    bio: "Marketing Manager | Travel lover 🌍",
    followersCount: 789,
    followingCount: 345,
    postsCount: 123,
    joinDate: new Date(2021, 11, 5),
  },
  david: {
    id: "david",
    name: "David Wilson",
    username: "davidw",
    avatar: "/professional-man-headshot.png",
    status: "offline",
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2),
    bio: "Photographer | Nature enthusiast 📸",
    followersCount: 2345,
    followingCount: 123,
    postsCount: 234,
    joinDate: new Date(2020, 3, 18),
  },
  emma: {
    id: "emma",
    name: "Emma Brown",
    username: "emma_b",
    avatar: "/friendly-woman-headshot.png",
    status: "online",
    bio: "Writer | Book lover 📚",
    followersCount: 567,
    followingCount: 432,
    postsCount: 156,
    joinDate: new Date(2022, 1, 28),
  },
  frank: {
    id: "frank",
    name: "Frank Miller",
    username: "frank_m",
    avatar: "/man-beard-headshot.png",
    status: "away",
    bio: "Chef | Food blogger 🍳",
    followersCount: 1567,
    followingCount: 234,
    postsCount: 345,
    joinDate: new Date(2021, 7, 12),
  },
}

// Mock conversations
export const mockConversations: Record<string, Conversation> = {
  "1": {
    id: "1",
    type: "direct",
    participants: ["current", "alice"],
    unreadCount: 2,
    isPinned: true,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 1 week ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
  },
  "2": {
    id: "2",
    type: "group",
    name: "Project Team",
    participants: ["current", "bob", "carol", "david"],
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    avatar: "/placeholder-qm9ly.png",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
  },
  "3": {
    id: "3",
    type: "direct",
    participants: ["current", "emma"],
    unreadCount: 1,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
  },
  "4": {
    id: "4",
    type: "group",
    name: "Family",
    participants: ["current", "frank", "carol"],
    unreadCount: 5,
    isPinned: true,
    isMuted: false,
    isArchived: false,
    avatar: "/placeholder-ipxmg.png",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30), // 30 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
  },
  "5": {
    id: "5",
    type: "direct",
    participants: ["current", "david"],
    unreadCount: 0,
    isPinned: false,
    isMuted: true,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
  },
  "6": {
    id: "6",
    type: "group",
    name: "Book Club",
    participants: ["current", "alice", "emma", "frank"],
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    avatar: "/placeholder-57pha.png",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14), // 2 weeks ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
  },
}

// Mock messages for conversation "1" (Alice)
export const mockMessages: Record<string, Message[]> = {
  "1": [
    {
      id: "msg1",
      conversationId: "1",
      senderId: "alice",
      content: "Hey! How are you doing?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      status: "read",
    },
    {
      id: "msg2",
      conversationId: "1",
      senderId: "current",
      content: "I'm doing great! Just finished the project presentation.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 60 * 5), // 2 days ago + 5 min
      status: "read",
    },
    {
      id: "msg3",
      conversationId: "1",
      senderId: "alice",
      content: "That's awesome! How did it go?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 60 * 10), // 2 days ago + 10 min
      status: "read",
    },
    {
      id: "msg4",
      conversationId: "1",
      senderId: "current",
      content: "Really well! The client loved our approach. I think we'll get the contract.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 60 * 15), // 2 days ago + 15 min
      status: "read",
    },
    {
      id: "msg5",
      conversationId: "1",
      senderId: "alice",
      content: "🎉 Congratulations! That's fantastic news!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 60 * 20), // 2 days ago + 20 min
      status: "read",
    },
    {
      id: "msg6",
      conversationId: "1",
      senderId: "current",
      content: "Thanks! Want to celebrate this weekend?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1), // Yesterday
      status: "read",
    },
    {
      id: "msg7",
      conversationId: "1",
      senderId: "alice",
      content: "I know a great new restaurant downtown.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1 + 1000 * 60 * 30), // Yesterday + 30 min
      status: "read",
    },
    {
      id: "msg8",
      conversationId: "1",
      senderId: "alice",
      content: "Check out this place!",
      type: "image",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1 + 1000 * 60 * 35), // Yesterday + 35 min
      status: "read",
      metadata: {
        imageUrl: "/modern-restaurant-interior.png",
        width: 300,
        height: 200,
      },
    },
    {
      id: "msg9",
      conversationId: "1",
      senderId: "current",
      content: "Wow, that looks amazing! Let's book a table for Saturday evening.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23), // 23 hours ago
      status: "read",
    },
    {
      id: "msg10",
      conversationId: "1",
      senderId: "alice",
      content: "Perfect! I'll make a reservation for 7 PM.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22), // 22 hours ago
      status: "read",
    },
    {
      id: "msg11",
      conversationId: "1",
      senderId: "alice",
      content: "Here's the menu if you want to check it out beforehand",
      type: "file",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22 + 1000 * 60 * 5), // 22 hours ago + 5 min
      status: "read",
      metadata: {
        fileName: "restaurant-menu.pdf",
        fileSize: 2048576, // 2MB
      },
    },
    {
      id: "msg12",
      conversationId: "1",
      senderId: "current",
      content: "Thanks! I'll take a look. Can't wait for Saturday!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 21), // 21 hours ago
      status: "read",
    },
    {
      id: "msg13",
      conversationId: "1",
      senderId: "alice",
      content: "Hey, are we still on for tonight?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
      status: "delivered",
    },
    {
      id: "msg14",
      conversationId: "1",
      senderId: "alice",
      content: "I'm getting ready to leave soon!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 minutes ago
      status: "delivered",
    },
  ],
  "2": [
    {
      id: "msg15",
      conversationId: "2",
      senderId: "bob",
      content: "Good morning team! Ready for today's sprint review?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: "read",
    },
    {
      id: "msg16",
      conversationId: "2",
      senderId: "carol",
      content: "Yes! I've prepared the demo for the new features.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 1000 * 60 * 5), // 2 hours ago + 5 min
      status: "read",
    },
    {
      id: "msg17",
      conversationId: "2",
      senderId: "current",
      content: "Great! I'll share the performance metrics we discussed.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 1000 * 60 * 10), // 2 hours ago + 10 min
      status: "read",
    },
    {
      id: "msg18",
      conversationId: "2",
      senderId: "david",
      content: "I might be a few minutes late, stuck in traffic.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      status: "read",
    },
  ],
  "3": [
    {
      id: "msg19",
      conversationId: "3",
      senderId: "emma",
      content: "Did you see the latest episode of that show we talked about?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      status: "sent",
    },
  ],
  "4": [
    {
      id: "msg20",
      conversationId: "4",
      senderId: "frank",
      content: "Don't forget about Sunday dinner!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      status: "delivered",
    },
    {
      id: "msg21",
      conversationId: "4",
      senderId: "carol",
      content: "I'll bring dessert 🍰",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 12), // 12 minutes ago
      status: "delivered",
    },
    {
      id: "msg22",
      conversationId: "4",
      senderId: "frank",
      content: "Perfect! See you all at 6 PM.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
      status: "delivered",
    },
  ],
  "5": [
    {
      id: "msg23",
      conversationId: "5",
      senderId: "david",
      content: "Thanks for the help with the code review earlier.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
      status: "read",
    },
  ],
  "6": [
    {
      id: "msg24",
      conversationId: "6",
      senderId: "alice",
      content: "What did everyone think of this month's book?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      status: "read",
    },
    {
      id: "msg25",
      conversationId: "6",
      senderId: "emma",
      content: "I loved it! The plot twist in chapter 12 was incredible.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6 + 1000 * 60 * 15), // 6 hours ago + 15 min
      status: "read",
    },
  ],
}

// Mock stories data
export const mockStories: Record<string, Story[]> = {
  current: [
    {
      id: "story1",
      userId: "current",
      type: "image",
      mediaUrl: "/placeholder-9bdve.png",
      duration: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      isViewed: false,
    },
  ],
  alice: [
    {
      id: "story2",
      userId: "alice",
      type: "image",
      mediaUrl: "/modern-design-workspace.png",
      duration: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1), // 1 hour ago
      isViewed: false,
    },
    {
      id: "story3",
      userId: "alice",
      type: "image",
      mediaUrl: "/cozy-coffee-shop.png",
      duration: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 30), // 30 minutes ago
      isViewed: false,
    },
  ],
  bob: [
    {
      id: "story4",
      userId: "bob",
      type: "image",
      mediaUrl: "/coding-setup.png",
      duration: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      isViewed: true,
    },
  ],
  carol: [
    {
      id: "story5",
      userId: "carol",
      type: "image",
      mediaUrl: "/diverse-travel-destinations.png",
      duration: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
      isViewed: false,
    },
  ],
  david: [
    {
      id: "story6",
      userId: "david",
      type: "image",
      mediaUrl: "/nature-photography-collection.png",
      duration: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      isViewed: false,
    },
  ],
}

// Mock posts data
export const mockPosts: Record<string, Post> = {
  post1: {
    id: "post1",
    userId: "alice",
    content:
      "Just finished designing a new mobile app interface! Really excited about the clean, minimal approach we took. What do you think about this color palette? 🎨 #design #ui #mobile",
    mediaUrls: ["/modern-design-workspace.png"],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    likesCount: 24,
    commentsCount: 8,
    sharesCount: 3,
    isLiked: true,
    isSaved: false,
    hashtags: ["design", "ui", "mobile"],
    mentions: [],
  },
  post2: {
    id: "post2",
    userId: "david",
    content:
      "Golden hour at the lake today. Sometimes you just need to disconnect and appreciate nature's beauty. 📸✨ #photography #nature #goldenhour",
    mediaUrls: ["/nature-photography-collection.png"],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    likesCount: 67,
    commentsCount: 12,
    sharesCount: 8,
    isLiked: false,
    isSaved: true,
    hashtags: ["photography", "nature", "goldenhour"],
    mentions: [],
  },
  post3: {
    id: "post3",
    userId: "frank",
    content:
      "Tried a new recipe today - homemade pasta with truffle oil and wild mushrooms. The aroma alone was incredible! Recipe in the comments 👇 #cooking #pasta #homemade",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    likesCount: 45,
    commentsCount: 15,
    sharesCount: 12,
    isLiked: true,
    isSaved: true,
    hashtags: ["cooking", "pasta", "homemade"],
    mentions: [],
  },
  post4: {
    id: "post4",
    userId: "carol",
    content:
      "Amazing weekend in Barcelona! The architecture here is absolutely stunning. Gaudí's work never fails to inspire me. Already planning my next trip! ✈️ #travel #barcelona #architecture",
    mediaUrls: ["/diverse-travel-destinations.png"],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
    likesCount: 89,
    commentsCount: 23,
    sharesCount: 16,
    isLiked: false,
    isSaved: false,
    hashtags: ["travel", "barcelona", "architecture"],
    mentions: [],
  },
  post5: {
    id: "post5",
    userId: "bob",
    content:
      "Late night coding session with some new React patterns. Finally got this complex state management working smoothly! Sometimes the best solutions come at 2 AM 💻 #coding #react #javascript",
    mediaUrls: ["/coding-setup.png"],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
    likesCount: 156,
    commentsCount: 34,
    sharesCount: 28,
    isLiked: true,
    isSaved: true,
    hashtags: ["coding", "react", "javascript"],
    mentions: [],
  },
  post6: {
    id: "post6",
    userId: "emma",
    content:
      "Just finished reading 'The Seven Husbands of Evelyn Hugo' and I'm absolutely speechless. What a masterpiece! Anyone else read this? I need someone to discuss it with! 📚 #books #reading #bookclub",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18), // 18 hours ago
    likesCount: 32,
    commentsCount: 19,
    sharesCount: 5,
    isLiked: false,
    isSaved: false,
    hashtags: ["books", "reading", "bookclub"],
    mentions: [],
  },
  post7: {
    id: "post7",
    userId: "alice",
    content:
      "Morning coffee and some sketching. There's something magical about putting ideas on paper before they become digital. ☕️✏️ #design #sketching #creative",
    mediaUrls: ["/cozy-coffee-shop.png"],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    likesCount: 78,
    commentsCount: 12,
    sharesCount: 6,
    isLiked: true,
    isSaved: false,
    hashtags: ["design", "sketching", "creative"],
    mentions: [],
  },
  post8: {
    id: "post8",
    userId: "david",
    content:
      "Captured this incredible sunset from the mountain trail yesterday. The colors were absolutely breathtaking! Nature never ceases to amaze me. 🌅 #photography #sunset #hiking",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 30), // 30 hours ago
    likesCount: 124,
    commentsCount: 18,
    sharesCount: 22,
    isLiked: false,
    isSaved: true,
    hashtags: ["photography", "sunset", "hiking"],
    mentions: [],
  },
  post9: {
    id: "post9",
    userId: "frank",
    content:
      "Sunday brunch special: fluffy pancakes with fresh berries and maple syrup. Sometimes the simple things in life are the most satisfying! 🥞 #brunch #cooking #weekend",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 36), // 36 hours ago
    likesCount: 92,
    commentsCount: 25,
    sharesCount: 14,
    isLiked: true,
    isSaved: false,
    hashtags: ["brunch", "cooking", "weekend"],
    mentions: [],
  },
  post10: {
    id: "post10",
    userId: "carol",
    content:
      "Team building day at the office! Nothing brings people together like a good escape room challenge. We actually made it out with 2 minutes to spare! 🔓 #teamwork #office #fun",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    likesCount: 67,
    commentsCount: 31,
    sharesCount: 8,
    isLiked: false,
    isSaved: false,
    hashtags: ["teamwork", "office", "fun"],
    mentions: [],
  },
  post11: {
    id: "post11",
    userId: "bob",
    content:
      "Finally deployed the new feature we've been working on for months! The user feedback has been incredible so far. Nothing beats the feeling of shipping quality code. 🚀 #development #deployment #success",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 54), // 54 hours ago
    likesCount: 189,
    commentsCount: 42,
    sharesCount: 35,
    isLiked: true,
    isSaved: true,
    hashtags: ["development", "deployment", "success"],
    mentions: [],
  },
  post12: {
    id: "post12",
    userId: "emma",
    content:
      "Book club meeting tonight! We're discussing 'Klara and the Sun' by Kazuo Ishiguro. Such a beautiful and thought-provoking story about AI and humanity. 📖 #bookclub #reading #literature",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 60), // 60 hours ago
    likesCount: 43,
    commentsCount: 16,
    sharesCount: 7,
    isLiked: false,
    isSaved: true,
    hashtags: ["bookclub", "reading", "literature"],
    mentions: [],
  },
  post13: {
    id: "post13",
    userId: "alice",
    content:
      "Working on a new brand identity for a sustainable fashion startup. Love projects that align with my values! The color palette is inspired by natural earth tones. 🌱 #branding #sustainability #design",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72), // 3 days ago
    likesCount: 156,
    commentsCount: 28,
    sharesCount: 19,
    isLiked: true,
    isSaved: false,
    hashtags: ["branding", "sustainability", "design"],
    mentions: [],
  },
  post14: {
    id: "post14",
    userId: "david",
    content:
      "Early morning wildlife photography session paid off! Managed to capture this beautiful deer family in their natural habitat. Patience is key in wildlife photography. 🦌 #wildlife #photography #nature",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 84), // 84 hours ago
    likesCount: 203,
    commentsCount: 35,
    sharesCount: 41,
    isLiked: false,
    isSaved: true,
    hashtags: ["wildlife", "photography", "nature"],
    mentions: [],
  },
  post15: {
    id: "post15",
    userId: "frank",
    content:
      "Experimenting with molecular gastronomy tonight! Created these amazing caviar pearls using sodium alginate. Science meets culinary art! 🧪👨‍🍳 #moleculargastronomy #cooking #science",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 96), // 4 days ago
    likesCount: 87,
    commentsCount: 22,
    sharesCount: 15,
    isLiked: true,
    isSaved: false,
    hashtags: ["moleculargastronomy", "cooking", "science"],
    mentions: [],
  },
}

// Mock comments data
export const mockComments: Record<string, Comment[]> = {
  post1: [
    {
      id: "comment1",
      postId: "post1",
      userId: "bob",
      content: "Love the color scheme! Very modern and clean 👌",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
      likesCount: 3,
      isLiked: false,
    },
    {
      id: "comment2",
      postId: "post1",
      userId: "emma",
      content: "This looks amazing! What tool did you use for the mockups?",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
      likesCount: 1,
      isLiked: true,
    },
  ],
  post2: [
    {
      id: "comment3",
      postId: "post2",
      userId: "alice",
      content: "Absolutely stunning! The lighting is perfect ✨",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      likesCount: 5,
      isLiked: true,
    },
  ],
  post3: [
    {
      id: "comment4",
      postId: "post3",
      userId: "carol",
      content: "This looks delicious! Please share the recipe 🤤",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      likesCount: 8,
      isLiked: false,
    },
  ],
}

// Mock notifications data
export const mockNotifications: Notification[] = [
  {
    id: "notif1",
    type: "like",
    userId: "alice",
    targetId: "post1",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    isRead: false,
    metadata: {
      postId: "post1",
    },
  },
  {
    id: "notif2",
    type: "comment",
    userId: "bob",
    targetId: "post1",
    content: "Love the color scheme! Very modern and clean 👌",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1), // 1 hour ago
    isRead: false,
    metadata: {
      postId: "post1",
      commentId: "comment1",
    },
  },
  {
    id: "notif3",
    type: "follow",
    userId: "emma",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    isRead: true,
  },
  {
    id: "notif4",
    type: "like",
    userId: "carol",
    targetId: "post3",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    isRead: true,
    metadata: {
      postId: "post3",
    },
  },
  {
    id: "notif5",
    type: "story_reaction",
    userId: "david",
    targetId: "story1",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    isRead: true,
    metadata: {
      storyId: "story1",
      emoji: "❤️",
    },
  },
  {
    id: "notif6",
    type: "mention",
    userId: "frank",
    targetId: "post6",
    content: "Great discussion about books! @you should check this out.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    isRead: true,
    metadata: {
      postId: "post6",
    },
  },
  {
    id: "notif7",
    type: "like",
    userId: "alice",
    targetId: "post5",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    isRead: true,
    metadata: {
      postId: "post5",
    },
  },
  {
    id: "notif8",
    type: "comment",
    userId: "emma",
    targetId: "post2",
    content: "This looks amazing! What tool did you use for the mockups?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    isRead: true,
    metadata: {
      postId: "post2",
      commentId: "comment2",
    },
  },
]

// Update conversations with last messages
Object.keys(mockMessages).forEach((conversationId) => {
  const messages = mockMessages[conversationId]
  if (messages.length > 0) {
    const lastMessage = messages[messages.length - 1]
    if (mockConversations[conversationId]) {
      mockConversations[conversationId].lastMessage = lastMessage
    }
  }
})

export const initialChatState: ChatState & {
  stories: Record<string, Story[]>
  posts: Record<string, Post>
  comments: Record<string, Comment[]>
  notifications: Notification[]
  following: string[]
} = {
  currentUser: mockUsers.current,
  users: mockUsers,
  conversations: mockConversations,
  messages: mockMessages,
  typingUsers: [],
  selectedConversationId: "1",
  stories: mockStories,
  posts: mockPosts,
  comments: mockComments,
  notifications: mockNotifications,
  following: ["alice", "bob", "carol", "david", "emma", "frank"],
}
