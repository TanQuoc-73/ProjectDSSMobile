import type { SupabaseClient } from "@supabase/supabase-js"

export async function getRequirement(supabase: SupabaseClient, sessionId: string, userId: string) {
  const { data, error } = await supabase
    .from("project_requirements")
    .select("*")
    .eq("session_id", sessionId)
    .single()
  if (error) throw error
  return data
}

export async function upsertRequirement(supabase: SupabaseClient, sessionId: string, userId: string, fields: any) {
  const { data, error } = await supabase
    .from("project_requirements")
    .upsert([{ session_id: sessionId, ...fields }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteRequirement(supabase: SupabaseClient, sessionId: string, userId: string) {
  const { error } = await supabase
    .from("project_requirements")
    .delete()
    .eq("session_id", sessionId)
  if (error) throw error
  return { success: true }
}
