import { NextResponse } from "next/server"
import { getResults, saveResults, getRecommendation, saveRecommendation } from "@/server/services/resultService"
import { supabase } from "@/lib/supabaseClient"

export async function GET(_: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const results = await getResults(params.sessionId)
  const recommendation = await getRecommendation(params.sessionId)
  return NextResponse.json({ results, recommendation })
}

export async function POST(req: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const results = await saveResults(params.sessionId, body.results)
  const recommendation = body.recommendation
    ? await saveRecommendation(params.sessionId, body.recommendation)
    : null

  return NextResponse.json({ results, recommendation })
}
