'use client'
import { useCallback, useLayoutEffect } from 'react'
import { useClientValue } from '@/hooks/useClientValue'
import { storage } from '@/utils/storage'
import { isNight } from '@/utils/sun'

const MODES = ['auto', 'light', 'dark']
const KEY = 'themeMode'
const EVENT = 'arzum-theme-mode'

// Saxlanılmış rejim: bu tabda dəyişəndə (EVENT) və başqa tabda dəyişəndə (storage) yenilənir
const subscribeMode = (cb) => {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', cb) }
}
const readMode = () => {
  const m = storage.get(KEY, 'auto')
  return MODES.includes(m) ? m : 'auto'
}

// Gecə/gündüz: hər dəqiqə və səhifəyə qayıdanda yoxlanılır
const subscribeNight = (cb) => {
  const id = setInterval(cb, 60000)
  document.addEventListener('visibilitychange', cb)
  return () => { clearInterval(id); document.removeEventListener('visibilitychange', cb) }
}

// Rejim: 'auto' (gün batanda qaranlıq, gün çıxanda işıqlı), 'light' və ya 'dark'.
// İlk tema public/theme-init.js ilə səhifə görünməzdən əvvəl qoyulur; burada React onu davam etdirir.
// Serverdə rejim 'auto', tema null (bilinmir) — brauzerdə dərhal real dəyərlər gəlir.
export function useTheme() {
  const mode = useClientValue(readMode, 'auto', subscribeMode)
  const night = useClientValue(() => isNight(), null, subscribeNight)
  const theme = mode === 'auto' ? (night === null ? null : night ? 'dark' : 'light') : mode

  useLayoutEffect(() => { if (theme) document.documentElement.dataset.theme = theme }, [theme])

  const setMode = useCallback((m) => {
    storage.set(KEY, m)
    window.dispatchEvent(new Event(EVENT))
  }, [])
  return { mode, setMode, theme }
}
