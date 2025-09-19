"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { useSession } from "@/hooks/useSessions"

export default function SessionDetailPage() {
  const params = useParams()
  const id = (params?.id as string) || undefined
  const { session, loading, error } = useSession(id)

  if (loading) return <p className="p-6">Loading...</p>
  if (error) return <p className="p-6 text-red-400">{error}</p>
  if (!session) return <p className="p-6">Session not found</p>

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">{session.project_name}</h1>
      <p className="text-gray-400">{session.description}</p>
      <p>Status: <span className="font-semibold">{session.status}</span></p>
      <p className="text-sm text-gray-500">
        Created at: {new Date(session.created_at).toLocaleString()}
      </p>

      <div className="mt-6 space-x-4">
        <Link href={`/requirements/${session.id}`} className="text-blue-400 underline">
          Project Requirements
        </Link>
        <Link href={`/ahp/${session.id}`} className="text-blue-400 underline">
          AHP Analysis
        </Link>
        <Link href={`/results/${session.id}`} className="text-blue-400 underline">
          Results
        </Link>
        <Link href={`/reports/${session.id}`} className="text-blue-400 underline">
          Reports
        </Link>
      </div>
    </div>
  )
}
