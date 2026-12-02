import { createClient } from '@supabase/supabase-js'

// The two values below are public on purpose: they only say which Supabase
// project this page talks to. They are visible in the page's code, and that
// is fine: the database rules (row level security) decide which rows each
// signed-in person is allowed to see.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
