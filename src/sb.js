let _sbPromise = null

export function getSb() {
  if (!_sbPromise) {
    _sbPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
    )
  }
  return _sbPromise
}
