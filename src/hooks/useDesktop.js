'use client'
import { useClientValue } from '@/hooks/useClientValue'

const QUERY = '(min-width: 801px)'

const subscribe = (cb) => {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

// Serverdə ekran ölçüsü bilinmir: HTML-də false, brauzerdə dərhal real dəyər.
export const useDesktop = () => useClientValue(() => window.matchMedia(QUERY).matches, false, subscribe)
