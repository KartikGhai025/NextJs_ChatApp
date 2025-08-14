# Chat Application

A modern, production-ready chat application built with Next.js 14+, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- **Real-time Chat Interface**: Complete chat experience with message bubbles, typing indicators, and read receipts
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Dark Mode Support**: System-aware theme switching with manual override
- **Accessibility First**: Full keyboard navigation, screen reader support, and ARIA labels
- **Rich Message Types**: Support for text, images, files, and system messages
- **Conversation Management**: Search, pin, mute, and archive conversations
- **User Presence**: Online/offline status indicators and last seen timestamps
- **Settings Panel**: Comprehensive user preferences and privacy controls

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Context + useReducer
- **Mock Data**: In-memory store with simulated real-time updates

## Getting Started

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Run the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

\`\`\`
├── app/
│   ├── (chat)/page.tsx          # Main chat interface
│   ├── calls/page.tsx           # Call history page
│   ├── settings/page.tsx        # User settings
│   ├── layout.tsx               # Root layout with providers
│   └── globals.css              # Global styles and CSS variables
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── sidebar.tsx              # Conversation sidebar
│   ├── chat-header.tsx          # Chat header with actions
│   ├── messages.tsx             # Messages container
│   ├── message-bubble.tsx       # Individual message component
│   ├── composer.tsx             # Message input with attachments
│   ├── conversation-item.tsx    # Sidebar conversation item
│   └── ...                      # Other components
├── contexts/
│   └── chat-context.tsx         # Chat state management
├── hooks/
│   ├── use-fake-realtime.ts     # Simulated real-time updates
│   └── use-mobile.tsx           # Mobile detection hook
├── lib/
│   ├── types.ts                 # TypeScript interfaces
│   ├── mock-data.ts             # Sample data and initial state
│   └── utils.ts                 # Utility functions
\`\`\`

## Key Features

### Desktop Layout
- **Fixed Sidebar**: 320px width with conversation list and search
- **Main Chat Area**: Flexible width with header, messages, and composer
- **Context Menus**: Right-click actions for conversations and messages

### Mobile Layout
- **Bottom Navigation**: Three tabs (Chats, Calls, Settings)
- **Slide-over Sidebar**: Full-width conversation list
- **Touch Optimized**: Larger touch targets and mobile-friendly interactions

### Accessibility
- **Keyboard Navigation**: Full app navigation without mouse
- **Screen Reader Support**: Comprehensive ARIA labels and roles
- **Focus Management**: Visible focus indicators and logical tab order
- **Reduced Motion**: Respects user's motion preferences

### Message Features
- **Rich Content**: Text, images, files, and system messages
- **Message Grouping**: Consecutive messages from same sender
- **Read Receipts**: Single/double check marks for message status
- **Timestamps**: Smart formatting (time, day, date)
- **Context Actions**: Copy, reply, and more options

### Real-time Simulation
- **Typing Indicators**: Animated dots when users are typing
- **Presence Updates**: Online/offline status changes
- **Message Delivery**: Simulated message sending and receiving
- **Status Updates**: Read receipt simulation

## Customization

The app uses CSS custom properties for theming. Modify `app/globals.css` to customize colors, spacing, and other design tokens.

### Theme Variables
- Light and dark mode color schemes
- Consistent border radius and spacing
- Accessible color contrast ratios

## Browser Support

- Modern browsers with ES2020+ support
- Mobile Safari and Chrome on iOS/Android
- Responsive design from 320px to 4K displays

## Performance

- **Code Splitting**: Automatic route-based splitting
- **Optimized Images**: Next.js Image component with lazy loading
- **Efficient Rendering**: React.memo and useMemo optimizations
- **Smooth Animations**: CSS transitions with reduced motion support

## License

MIT License - feel free to use this project as a starting point for your own chat applications.
