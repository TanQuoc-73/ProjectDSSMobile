import { supabase } from "@/lib/supabaseClient"
import jsPDF from "jspdf"
import * as XLSX from "xlsx"

export async function generatePDFReport(sessionId: string, results: any, recommendation: any) {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text("DSS Report", 20, 20)
  doc.setFontSize(12)
  doc.text(`Session: ${sessionId}`, 20, 30)
  doc.text(`Recommendation: ${recommendation?.primary_reason || "N/A"}`, 20, 40)
  doc.text("Results:", 20, 50)
  doc.text(JSON.stringify(results, null, 2), 20, 60)

  const pdfData = doc.output("arraybuffer")
  const filePath = `reports/${sessionId}.pdf`

  const { error } = await supabase.storage.from("reports").upload(filePath, pdfData, {
    contentType: "application/pdf",
    upsert: true,
  })
  if (error) throw error

  await supabase.from("generated_reports").insert({
    session_id: sessionId,
    report_type: "pdf",
    file_path: filePath,
  })

  return filePath
}

export async function generateExcelReport(sessionId: string, results: any, recommendation: any) {
  const ws = XLSX.utils.json_to_sheet([
    { Session: sessionId, Recommendation: recommendation?.primary_reason || "N/A", ...results },
  ])
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Report")

  const excelData = XLSX.write(wb, { type: "array", bookType: "xlsx" })
  const filePath = `reports/${sessionId}.xlsx`

  const { error } = await supabase.storage.from("reports").upload(filePath, excelData, {
    contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    upsert: true,
  })
  if (error) throw error

  await supabase.from("generated_reports").insert({
    session_id: sessionId,
    report_type: "excel",
    file_path: filePath,
  })

  return filePath
}
