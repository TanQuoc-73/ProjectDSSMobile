import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"

export async function POST(req: Request) {
  const { email, password } = await req.json()

  // Pass cookies function directly; do not await or wrap it
  const supabase = createRouteHandlerClient({ cookies })

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  // auth-helpers sẽ gắn cookie auth vào phản hồi thông qua cookies() API
  return NextResponse.json({ user: data.user, session: data.session })
}
