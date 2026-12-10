import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { isNight } from '@/utils/sun'

// public/theme-init.js (səhifə açılan an) və src/utils/sun.js (React) eyni nəticə verməlidir,
// yoxsa sayt açılanda tema bir anlıq dəyişərdi.
function loadInit(stored) {
  const attrs = {}
  const ctx = {
    window: {},
    Math, Date,
    localStorage: { getItem: () => stored },
    document: { documentElement: { setAttribute: (k, v) => { attrs[k] = v } }, addEventListener: () => {} },
  }
  runInNewContext(readFileSync('public/theme-init.js', 'utf8'), ctx)
  return { isNightInit: ctx.window.__arzumIsNight, attrs }
}

describe('theme-init.js', () => {
  const { isNightInit } = loadInit(null)
  it('gün batımı hesabı sun.js ilə eynidir (il boyu, hər 37 dəqiqədən bir)', () => {
    const start = Date.UTC(2026, 0, 1)
    for (let t = start; t < start + 366 * 86400000; t += 37 * 60000) {
      const d = new Date(t)
      expect(isNightInit(d)).toBe(isNight(d))
    }
  })
  it('seçilmiş rejim (light/dark) avtomatikdən üstündür', () => {
    expect(loadInit('dark').attrs['data-theme']).toBe('dark')
    expect(loadInit('light').attrs['data-theme']).toBe('light')
  })
})
