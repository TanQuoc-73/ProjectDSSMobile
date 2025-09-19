import { NextResponse } from "next/server"
import { generatePDFReport, generateExcelReport } from "@/server/services/reportService"
import { getResults, getRecommendation } from "@/server/services/resultService"
import { supabase } from "@/lib/supabaseClient"

export async function POST(req: Request, { params }: { params: { sessionId: string } }) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { type } = await req.json()
  const results = await getResults(params.sessionId)
  const recommendation = await getRecommendation(params.sessionId)

  let filePath
  if (type === "pdf") {
    filePath = await generatePDFReport(params.sessionId, results, recommendation)
  } else if (type === "excel") {
    filePath = await generateExcelReport(params.sessionId, results, recommendation)
  } else {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 })
  }

  return NextResponse.json({ filePath })
}
