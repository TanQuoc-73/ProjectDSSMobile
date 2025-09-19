import { NextResponse } from "next/server"
import { getAlternativeEvaluations, saveAlternativeEvaluation } from "@/server/services/ahpService"
import { supabase } from "@/lib/supabaseClient"

export async function GET(_: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const evaluations = await getAlternativeEvaluations(params.sessionId)
  return NextResponse.json(evaluations)
}

export async function POST(req: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const saved = await saveAlternativeEvaluation(params.sessionId, body)
  return NextResponse.json(saved)
}
