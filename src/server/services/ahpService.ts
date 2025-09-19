import { supabase } from "@/lib/supabaseClient"

export async function savePairwiseComparison(sessionId: string, comparison: any) {
  const { data, error } = await supabase
    .from("ahp_pairwise_comparisons")
    .upsert([{ session_id: sessionId, ...comparison }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getPairwiseComparisons(sessionId: string) {
  const { data, error } = await supabase
    .from("ahp_pairwise_comparisons")
    .select("*")
    .eq("session_id", sessionId)
  if (error) throw error
  return data
}
export async function saveAlternativeEvaluation(sessionId: string, evaluation: any) {
  const { data, error } = await supabase
    .from("ahp_alternative_evaluations")
    .upsert([{ session_id: sessionId, ...evaluation }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getAlternativeEvaluations(sessionId: string) {
  const { data, error } = await supabase
    .from("ahp_alternative_evaluations")
    .select("*")
    .eq("session_id", sessionId)
  if (error) throw error
  return data
}
export function calculateAHP(matrix: number[][]) {
  const n = matrix.length
  const colSums = Array(n).fill(0)
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) colSums[j] += matrix[i][j]
  }
  const normMatrix = matrix.map(row => row.map((val, j) => val / colSums[j]))
  const weights = normMatrix.map(row => row.reduce((a, b) => a + b, 0) / n)

  // λmax, CI, CR
  const lambdaMax = weights
    .map((w, i) => matrix[i].reduce((sum, val, j) => sum + val * weights[j], 0) / w)
    .reduce((a, b) => a + b, 0) / n
  const ci = (lambdaMax - n) / (n - 1)
  const ri = [0, 0, 0.58, 0.9, 1.12, 1.24] // RI table cho n=1..6
  const cr = ci / (ri[n] || 1)

  return { weights, lambdaMax, ci, cr }
}


