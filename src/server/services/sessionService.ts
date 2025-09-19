import type { SupabaseClient } from "@supabase/supabase-js"

export async function getSessions(supabase: SupabaseClient, userId: string) {
  const { data, error } = await supabase
    .from("analysis_sessions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
  if (error) throw error
  return data
}

export async function getSessionById(supabase: SupabaseClient, id: string, userId: string) {
  const { data, error } = await supabase
    .from("analysis_sessions")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .single()
  if (error) throw error
  return data
}

export async function createSession(
  supabase: SupabaseClient,
  userId: string,
  projectName: string,
  description?: string
) {
  const { data, error } = await supabase
    .from("analysis_sessions")
    .insert([{ user_id: userId, project_name: projectName, description }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateSession(
  supabase: SupabaseClient,
  id: string,
  userId: string,
  fields: any
) {
  const { data, error } = await supabase
    .from("analysis_sessions")
    .update(fields)
    .eq("id", id)
    .eq("user_id", userId)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteSession(supabase: SupabaseClient, id: string, userId: string) {
  const { error } = await supabase
    .from("analysis_sessions")
    .delete()
    .eq("id", id)
    .eq("user_id", userId)
  if (error) throw error
  return { success: true }
}
