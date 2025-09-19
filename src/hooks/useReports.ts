"use client"

import { useState, useEffect } from "react"

export function useReports(sessionId: string) {
  const [reports, setReports] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return
    fetch(`/api/reports/${sessionId}`)
      .then(res => res.json())
      .then(data => setReports(data))
      .finally(() => setLoading(false))
  }, [sessionId])

  return { reports, loading }
}

export async function generateReport(sessionId: string, type: "pdf" | "excel") {
  const res = await fetch(`/api/reports/${sessionId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type }),
  })
  if (!res.ok) throw new Error("Failed to generate report")
  return res.json() as Promise<{ filePath: string }>
}
