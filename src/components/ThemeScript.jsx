'use client'
import { useClientValue } from '@/hooks/useClientValue'

// The script only matters in the server HTML, where it runs before first paint. Switching the language re-mounts <html>
// in the browser, and React reports an error for a <script> created there (it would never execute anyway).
export default function ThemeScript() {
  const inServerHtml = useClientValue(() => false, true)
  // eslint-disable-next-line @next/next/no-sync-scripts
  return inServerHtml ? <script src="/theme-init.js" /> : null
}
