"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { supabaseClient } from "@/lib/supabaseClient"
import type { ProjectRequirement } from "@/types/db"

export function useRequirement(sessionId: string) {
  const { user, loading: authLoading } = useAuth()
  const [requirement, setRequirement] = useState<ProjectRequirement | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      if (!sessionId) return
      if (authLoading) return
      if (!user) {
        setRequirement(null)
        setError("Please sign in to view requirements")
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const { data, error } = await supabaseClient
          .from("project_requirements")
          .select("*")
          .eq("session_id", sessionId)
          .maybeSingle?.() ?? { data: null, error: null }

        // Fallback if maybeSingle is not available in this client version
        let result = data as ProjectRequirement | null
        if (!("maybeSingle" in supabaseClient.from("project_requirements") as any)) {
          const { data: singleData, error: singleErr } = await supabaseClient
            .from("project_requirements")
            .select("*")
            .eq("session_id", sessionId)
            .single()
          if (singleErr) {
            // if no rows, treat as null; else throw
            const msg = (singleErr as any)?.message || ""
            if (msg.toLowerCase().includes("no rows") || (singleErr as any)?.code === "PGRST116") {
              result = null
            } else {
              throw singleErr
            }
          } else {
            result = (singleData as any) ?? null
          }
        }

        setRequirement(result ?? null)
        setError(null)
      } catch (e: any) {
        console.error("❌ useRequirement error:", e)
        setError(e?.message || "Failed to load requirement")
        setRequirement(null)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [sessionId, user, authLoading])

  return { requirement, loading, error }
}

export async function saveRequirement(sessionId: string, fields: Partial<ProjectRequirement>) {
  // Ensure user is logged in
  let { data: { user } } = await supabaseClient.auth.getUser()
  if (!user) {
    const { data: { session } } = await supabaseClient.auth.getSession()
    user = session?.user ?? null
  }
  if (!user) throw new Error("Please sign in to save requirements")

  const { data, error } = await supabaseClient
    .from("project_requirements")
    .upsert([{ session_id: sessionId, ...fields }])
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as ProjectRequirement
}

export async function deleteRequirement(sessionId: string) {
  // Ensure user is logged in
  let { data: { user } } = await supabaseClient.auth.getUser()
  if (!user) {
    const { data: { session } } = await supabaseClient.auth.getSession()
    user = session?.user ?? null
  }
  if (!user) throw new Error("Please sign in to delete requirements")

  const { error } = await supabaseClient
    .from("project_requirements")
    .delete()
    .eq("session_id", sessionId)

  if (error) throw new Error(error.message)
  return { success: true }
}
