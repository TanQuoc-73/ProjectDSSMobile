import { supabase } from "@/lib/supabaseClient"

export async function getResults(sessionId: string) {
  const { data, error } = await supabase
    .from("ahp_results")
    .select("*")
    .eq("session_id", sessionId)
    .single()
  if (error) throw error
  return data
}

export async function saveResults(sessionId: string, results: any) {
  const { data, error } = await supabase
    .from("ahp_results")
    .upsert([{ session_id: sessionId, ...results }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getRecommendation(sessionId: string) {
  const { data, error } = await supabase
    .from("recommendations")
    .select("*")
    .eq("session_id", sessionId)
    .single()
  if (error) throw error
  return data
}

export async function saveRecommendation(sessionId: string, recommendation: any) {
  const { data, error } = await supabase
    .from("recommendations")
    .upsert([{ session_id: sessionId, ...recommendation }])
    .select()
    .single()
  if (error) throw error
  return data
}
