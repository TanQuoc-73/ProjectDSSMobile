// src/app/api/sessions/route.ts
import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"
import { createSession, getSessions } from "@/server/services/sessionService"

export async function GET() {
  try {
    const supabase = createRouteHandlerClient({ cookies })

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) {
      console.error("❌ GET /api/sessions user error:", error?.message)
      return NextResponse.json(
        { error: "Unauthorized" }, 
        { 
          status: 401,
          headers: {
            'Content-Type': 'application/json',
          }
        }
      )
    }

    const sessions = await getSessions(supabase, user.id)

    console.log("✅ GET /api/sessions success:", sessions)
    
    return NextResponse.json(
      Array.isArray(sessions) ? sessions : [],
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  } catch (err: any) {

    console.error("❌ GET /api/sessions db error:", err)
    return NextResponse.json(
      { error: err.message || "Internal server error" }, 
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }
}

export async function POST(req: Request) {
  try {
    const supabase = createRouteHandlerClient({ cookies })

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) {
      console.error("❌ POST /api/sessions user error:", error?.message)
      return NextResponse.json(
        { error: "Unauthorized" }, 
        { 
          status: 401,
          headers: {
            'Content-Type': 'application/json',
          }
        }
      )
    }

    const body = await req.json()
    console.log("📝 POST /api/sessions body:", body)

    const session = await createSession(supabase, user.id, body.projectName, body.description)

    console.log("✅ POST /api/sessions success:", session)
    
    return NextResponse.json(session, {
      headers: {
        'Content-Type': 'application/json',
      }
    })
  } catch (err: any) {
    console.error("❌ POST /api/sessions db error:", err)
    return NextResponse.json(
      { error: err.message || "Internal server error" }, 
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }
}