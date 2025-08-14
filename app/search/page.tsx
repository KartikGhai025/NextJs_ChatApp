"use client"

import { SearchBar } from "@/components/search-bar"
import { TopNavMobile } from "@/components/top-nav-mobile"

export default function SearchPage() {
  return (
    <div className="flex h-screen bg-background">
      {/* Mobile top navigation */}
      <div className="md:hidden">
        <TopNavMobile />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <div className="p-4">
          <SearchBar autoFocus />
        </div>
      </div>
    </div>
  )
}
