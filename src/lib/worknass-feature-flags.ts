const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseHostname = supabaseUrl ? new URL(supabaseUrl).hostname : ''

export const isLocalWorkNassRequestFlowEnabled =
  process.env.NODE_ENV === 'development' &&
  process.env.WORKNASS_REQUEST_FLOW_V2 === 'true' &&
  (supabaseHostname === 'localhost' || supabaseHostname === '127.0.0.1')
