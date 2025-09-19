import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"

// This route handles the OAuth callback from Supabase.
// It exchanges the `code` for a session and sets the auth cookies via auth-helpers.
export async function GET(request: Request) {
  const url = new URL(request.url)
  const code = url.searchParams.get("code")

  // Pass the cookies function directly as recommended by Supabase auth-helpers
  // Do not call cookies() here; the helper will invoke it as needed

  if (code) {
    const supabase = createRouteHandlerClient({ cookies })
    // This will set the auth cookies on the response via the cookies() API
    await supabase.auth.exchangeCodeForSession(code)
  }

  // Optional: if there is an error parameter from provider, surface it
  const error = url.searchParams.get("error")
  if (error) {
    // Redirect to home with error message as query (or to a dedicated error page)
    const redirectUrl = new URL("/", url.origin)
    redirectUrl.searchParams.set("auth_error", error)
    return NextResponse.redirect(redirectUrl)
  }

  // Redirect to home or a desired page after successful sign-in
  return NextResponse.redirect(new URL("/", url.origin))
}
