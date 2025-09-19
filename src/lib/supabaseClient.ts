import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"


export const supabase = createClient(supabaseUrl, supabaseAnonKey)
export const supabaseClient = createClientComponentClient()
