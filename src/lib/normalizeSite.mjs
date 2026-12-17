// Saytın ünvanını təmizləyir: "arzum.az", "https://arzum.az/", " https://arzum.az/ru/ " → "https://arzum.az"
// Səhv yazılıbsa boş qaytarır (səhv canonical Google-a zərər verər, build isə dayanmamalıdır).
export function normalizeSite(value) {
  const raw = String(value ?? '').trim()
  if (!raw) return ''
  try {
    const { protocol, hostname, origin } = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : `https://${raw}`)
    return /^https?:$/.test(protocol) && hostname ? origin : ''
  } catch {
    return ''
  }
}
