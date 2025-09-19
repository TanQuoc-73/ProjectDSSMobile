import { NextResponse } from "next/server"
import { getPairwiseComparisons, savePairwiseComparison } from "@/server/services/ahpService"
import { supabase } from "@/lib/supabaseClient"

export async function GET(_: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const comparisons = await getPairwiseComparisons(params.sessionId)
  return NextResponse.json(comparisons)
}

export async function POST(req: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const saved = await savePairwiseComparison(params.sessionId, body)
  return NextResponse.json(saved)
}
