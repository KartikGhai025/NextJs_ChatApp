import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { ChatProvider } from "@/contexts/chat-context"
import { DesktopNav } from "@/components/desktop-nav"
import { BottomNavMobile } from "@/components/bottom-nav-mobile"
import "./globals.css"

export const metadata: Metadata = {
  title: "Social Chat - Connect, Share, Discover",
  description: "A modern social media platform with chat, stories, and content discovery built with Next.js",
  generator: "v0.app",
  keywords: ["social media", "chat", "stories", "posts", "networking"],
  authors: [{ name: "Social Chat Team" }],
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ChatProvider>
            <div className="flex h-screen bg-background">
              <DesktopNav />

              {/* Main content area */}
              <div className="flex-1 flex flex-col md:border-l">
                <main className="flex-1 overflow-hidden" role="main">
                  {children}
                </main>

                <div className="md:hidden">
                  <BottomNavMobile />
                </div>
              </div>
            </div>
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
