import { NextResponse } from "next/server"
import { calculateAHP } from "@/server/services/ahpService"
import { supabase } from "@/lib/supabaseClient"

export async function POST(req: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { matrix } = await req.json()
  const result = calculateAHP(matrix)

  // lưu vào bảng ahp_results
  const { error } = await supabase.from("ahp_results").upsert([{
    session_id: params.sessionId,
    criteria_weights: result.weights,
    final_scores: {}, // sẽ tính thêm sau
    consistency_ratios: { level1: result.cr },
  }])
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  return NextResponse.json(result)
}
