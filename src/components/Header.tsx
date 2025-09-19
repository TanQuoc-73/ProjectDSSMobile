"use client"

import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { supabaseClient } from "@/lib/supabaseClient"

export default function Header() {
  const { user, loading, signOut } = useAuth()

  const handleLogin = async () => {
    const redirectTo = `${window.location.origin}/auth/callback`
    await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    })
  }

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white border-b border-gray-800">
      <nav className="flex items-center gap-6">
        <Link href="/" className="font-bold text-lg hover:text-gray-300">
          DSS Web
        </Link>
        <Link href="/sessions" className="hover:text-gray-300">
          Sessions
        </Link>
        <Link href="/about" className="hover:text-gray-300">
          About
        </Link>
      </nav>

      {loading ? (
        <span>Loading...</span>
      ) : user ? (
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-300">{user.email}</span>
          <Button variant="secondary" onClick={signOut}>
            Logout
          </Button>
        </div>
      ) : (
        <Button onClick={handleLogin}>Login with Google</Button>
      )}
    </header>
  )
}
