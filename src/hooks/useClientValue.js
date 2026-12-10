'use client'
import { useSyncExternalStore } from 'react'

const noop = () => () => {}

// Yalnız brauzerdə bilinən dəyər (ekran, saat, ünvan): serverdə `serverValue`, brauzerdə `get()`.
// useSyncExternalStore server HTML-i ilə uyğunsuzluq (hydration xətası) yaratmadan keçidi idarə edir.
export function useClientValue(get, serverValue, subscribe = noop) {
  return useSyncExternalStore(subscribe, get, () => serverValue)
}
