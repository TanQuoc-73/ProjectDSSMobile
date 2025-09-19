"use client"

import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { useRequirement, saveRequirement, deleteRequirement } from "@/hooks/useRequirements"
import type { ProjectRequirement } from "@/types/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function RequirementPage() {
  const params = useParams()
  const id = (params?.id as string) || ""

  const { requirement, loading } = useRequirement(id)
  const [form, setForm] = useState<Partial<ProjectRequirement>>({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (requirement) {
      setForm(requirement as ProjectRequirement)
    }
  }, [requirement])

  const handleChange = (key: keyof ProjectRequirement, value: any) => {
    setForm(prev => ({ ...(prev || {}), [key]: value }))
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      setMessage(null)
      await saveRequirement(id, form)
      setMessage("Saved successfully")
    } catch (e: any) {
      setError(e?.message || "Failed to save")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      setSaving(true)
      setError(null)
      setMessage(null)
      await deleteRequirement(id)
      setMessage("Deleted successfully")
    } catch (e: any) {
      setError(e?.message || "Failed to delete")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Requirements for Session {id}</h1>

      {error && <p className="text-red-400">{error}</p>}
      {message && <p className="text-green-400">{message}</p>}

      {!requirement ? (
        <p className="text-gray-400">No requirement yet. You can create one below.</p>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-300 mb-1">Budget Range</label>
          <Input
            value={(form as any)?.budget_range ?? ""}
            onChange={e => handleChange("budget_range", e.target.value as any)}
            placeholder="<200M | 200-500M | >500M"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1">Budget Amount</label>
          <Input
            type="number"
            value={(form as any)?.budget_amount ?? ""}
            onChange={e => handleChange("budget_amount", Number(e.target.value))}
            placeholder="Enter amount"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1">Timeline (months)</label>
          <Input
            type="number"
            value={(form as any)?.timeline_months ?? ""}
            onChange={e => handleChange("timeline_months", Number(e.target.value))}
            placeholder="e.g. 6"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1">Total Developers</label>
          <Input
            type="number"
            value={(form as any)?.total_developers ?? ""}
            onChange={e => handleChange("total_developers", Number(e.target.value))}
            placeholder="e.g. 4"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </Button>
        {requirement && (
          <Button variant="destructive" onClick={handleDelete} disabled={saving}>
            {saving ? "Deleting..." : "Delete"}
          </Button>
        )}
      </div>

      <div className="pt-6">
        <h2 className="text-lg font-semibold mb-2">Raw Data</h2>
        <pre className="bg-gray-900 text-gray-200 p-3 rounded overflow-auto text-sm">
          {JSON.stringify(form, null, 2)}
        </pre>
      </div>
    </div>
  )
}
