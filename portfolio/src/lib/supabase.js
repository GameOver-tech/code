import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const TABLES = {
  PROJECTS: 'projects',
  SERVICES: 'services',
  ABOUT: 'about',
  MESSAGES: 'messages'
}

export const STORAGE_BUCKETS = {
  IMAGES: 'portfolio-images'
}