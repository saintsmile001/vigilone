import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase environment variables are missing. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.'
  )
}

// 1. Standard Client (Handles user auth and normal operations)
export const supabase = createClient(
  supabaseUrl || 'https://placeholder-project.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
)

// 2. Admin Client (ONLY use this if this code runs on a secure backend/serverless function)
// If you must use it, isolate its auth state so it doesn't conflict with the standard client.
export const supabaseAdmin = typeof window === 'undefined' 
  ? createClient(
      supabaseUrl,
      process.env.SUPABASE_SERVICE_ROLE_KEY, // Use a non-VITE server-side env variable
      {
        auth: {
          persistSession: false, // Prevents it from writing to localStorage
          autoRefreshToken: false // Prevents background tokens refreshes from colliding
        }
      }
    )
  : null; // Returns null in the browser to protect your database