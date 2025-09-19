"use client"

import Link from "next/link"
import { useSessions, createSession } from "@/hooks/useSessions"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SessionsPage() {
  const { sessions, loading } = useSessions()
  const [projectName, setProjectName] = useState("")
  const [description, setDescription] = useState("")

  const handleCreate = async () => {
    if (!projectName) return
    await createSession(projectName, description)
    location.reload()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Analysis Sessions</h1>

      <div className="mb-6 flex gap-2">
        <Input
            placeholder="Project name"
            value={projectName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setProjectName(e.target.value)
            }
        />
        <Input
            placeholder="Description"
            value={description}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setDescription(e.target.value)
            }
        />

        <Button onClick={handleCreate}>Create</Button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-2">
          {sessions.map((s) => (
            <li key={s.id}>
              <Link
                href={`/sessions/${s.id}`}
                className="block p-3 border rounded bg-gray-800 text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="font-semibold">{s.project_name}</div>
                {s.description && (
                  <div className="text-gray-400">{s.description}</div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
