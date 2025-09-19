"use client"

import { useState, useEffect } from "react"

//
// Comparisons (so sánh tiêu chí)
//
export function useComparisons(sessionId: string) {
  const [comparisons, setComparisons] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return
    fetch(`/api/ahp/${sessionId}/comparisons`)
      .then(res => res.json())
      .then(data => setComparisons(data))
      .finally(() => setLoading(false))
  }, [sessionId])

  return { comparisons, loading }
}

export async function saveComparison(sessionId: string, comparison: any) {
  const res = await fetch(`/api/ahp/${sessionId}/comparisons`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comparison),
  })
  if (!res.ok) throw new Error("Failed to save comparison")
  return res.json()
}

//
// Alternatives (so sánh phương án)
//
export function useAlternatives(sessionId: string) {
  const [evaluations, setEvaluations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return
    fetch(`/api/ahp/${sessionId}/alternatives`)
      .then(res => res.json())
      .then(data => setEvaluations(data))
      .finally(() => setLoading(false))
  }, [sessionId])

  return { evaluations, loading }
}

export async function saveAlternative(sessionId: string, evaluation: any) {
  const res = await fetch(`/api/ahp/${sessionId}/alternatives`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(evaluation),
  })
  if (!res.ok) throw new Error("Failed to save alternative evaluation")
  return res.json()
}

//
// Calculate AHP
//
export async function calculateAHP(sessionId: string, matrix: number[][]) {
  const res = await fetch(`/api/ahp/${sessionId}/calculate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ matrix }),
  })
  if (!res.ok) throw new Error("Failed to calculate AHP")
  return res.json()
}
