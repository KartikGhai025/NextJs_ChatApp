"use client"

import { redirect } from "next/navigation"
import { useEffect } from "react"

export default function ProfileRedirectPage() {
  useEffect(() => {
    // Redirect to current user's profile
    redirect("/profile/current")
  }, [])

  return null
}
