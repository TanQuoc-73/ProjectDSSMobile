import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"
import { getRequirement, upsertRequirement, deleteRequirement } from "@/server/services/requirementService"

export async function GET(_: Request, { params }: { params: { sessionId: string } }) {
  const supabase = createRouteHandlerClient({ cookies })
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const requirement = await getRequirement(supabase, params.sessionId, user.id)
  return NextResponse.json(requirement)
}

export async function POST(req: Request, { params }: { params: { sessionId: string } }) {
  const supabase = createRouteHandlerClient({ cookies })
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const requirement = await upsertRequirement(supabase, params.sessionId, user.id, body)
  return NextResponse.json(requirement)
}

export async function DELETE(_: Request, { params }: { params: { sessionId: string } }) {
  const supabase = createRouteHandlerClient({ cookies })
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const result = await deleteRequirement(supabase, params.sessionId, user.id)
  return NextResponse.json(result)
}
