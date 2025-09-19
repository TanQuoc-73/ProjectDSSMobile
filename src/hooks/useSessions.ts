// src/hooks/useSessions.ts
"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { supabaseClient } from "@/lib/supabaseClient"
import type { AnalysisSession } from "@/types/db"

export function useSessions() {
  const { user, loading: authLoading } = useAuth()
  const [sessions, setSessions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      if (authLoading) return // đợi xác thực xong
      if (!user) {
        setSessions([])
        setError("Please sign in to view sessions")
        setLoading(false)
        return
      }

      try {
        const { data, error } = await supabaseClient
          .from("analysis_sessions")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })

        if (error) throw error
        setSessions(Array.isArray(data) ? data : [])
        setError(null)
      } catch (e: any) {
        console.error("❌ Load sessions error:", e)
        setError(e?.message || "Failed to load sessions")
        setSessions([])
      } finally {
        setLoading(false)
      }
    }

    run()
  }, [user, authLoading])

  return { sessions, loading, error }
}

export async function createSession(projectName: string, description?: string) {
  console.log("🚀 Creating session with:", { projectName, description })

  // Try to read current user
  let { data: { user } } = await supabaseClient.auth.getUser()
  // If user not ready (immediately after OAuth redirect), try to resolve session
  if (!user) {
    const { data: { session } } = await supabaseClient.auth.getSession()
    user = session?.user ?? null
  }
  if (!user) throw new Error("Please sign in to create sessions")

  const { data, error } = await supabaseClient
    .from("analysis_sessions")
    .insert([{ user_id: user.id, project_name: projectName, description }])
    .select()
    .single()

  if (error) {
    console.error("❌ Create session error:", error)
    throw new Error(error.message)
  }

  console.log("✅ Session created successfully:", data)
  return data
}

// Fetch a single session by ID for the current user
export function useSession(id?: string) {
  const { user, loading: authLoading } = useAuth()
  const [session, setSession] = useState<AnalysisSession | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = async () => {
    if (!id) return
    if (authLoading) return
    if (!user) {
      setSession(null)
      setError("Please sign in to view this session")
      setLoading(false)
      return
    }
    try {
      const { data, error } = await supabaseClient
        .from("analysis_sessions")
        .select("*")
        .eq("id", id)
        .eq("user_id", user.id)
        .single()
      if (error) throw error
      setSession((data as AnalysisSession) ?? null)
      setError(null)
    } catch (e: any) {
      console.error("❌ Load session by id error:", e)
      setError(e?.message || "Failed to load session")
      setSession(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user, authLoading])

  return { session, loading, error, refresh: load }
}

// Update a session by ID for the current user
export async function updateSessionById(id: string, fields: Partial<AnalysisSession>) {
  let { data: { user } } = await supabaseClient.auth.getUser()
  if (!user) {
    const { data: { session } } = await supabaseClient.auth.getSession()
    user = session?.user ?? null
  }
  if (!user) throw new Error("Please sign in to update sessions")

  const { data, error } = await supabaseClient
    .from("analysis_sessions")
    .update(fields)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data as AnalysisSession
}

// Delete a session by ID for the current user
export async function deleteSessionById(id: string) {
  let { data: { user } } = await supabaseClient.auth.getUser()
  if (!user) {
    const { data: { session } } = await supabaseClient.auth.getSession()
    user = session?.user ?? null
  }
  if (!user) throw new Error("Please sign in to delete sessions")

  const { error } = await supabaseClient
    .from("analysis_sessions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
  if (error) throw new Error(error.message)
  return { success: true }
}