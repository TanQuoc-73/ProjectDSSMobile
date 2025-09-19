"use client"

import { useState, useEffect } from "react"

export function useResults(sessionId: string) {
  const [results, setResults] = useState<any>(null)
  const [recommendation, setRecommendation] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return
    fetch(`/api/results/${sessionId}`)
      .then(res => res.json())
      .then(data => {
        setResults(data.results)
        setRecommendation(data.recommendation)
      })
      .finally(() => setLoading(false))
  }, [sessionId])

  return { results, recommendation, loading }
}

export async function saveResults(sessionId: string, results: any, recommendation?: any) {
  const res = await fetch(`/api/results/${sessionId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ results, recommendation }),
  })
  if (!res.ok) throw new Error("Failed to save results")
  return res.json()
}
