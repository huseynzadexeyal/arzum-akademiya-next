import { describe, expect, it } from 'vitest'
import { T } from '@/data/i18n'
import { existsSync } from 'node:fs'
import { SHOWS } from '@/data/theatre'
import { ICONS } from '@/data/activities'
import { NAV_LINKS, SPY_ALIAS } from '@/data/nav'
import { staff } from '@/data/staff'
import { ALBUMS } from '@/data/albums'

// Açar və massiv uzunluqlarının "forma"sını çıxarır (mətnin özünü yox)
const shape = (v) => (Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v)

describe('i18n', () => {
  it('AZ və RU açarları və massiv uzunluqları eynidir', () => {
    expect(shape(T.ru)).toEqual(shape(T.az))
  })
  it('boş mətn yoxdur', () => {
    const empties = []
    const walk = (v, path) => {
      if (typeof v === 'string') { if (!v.trim()) empties.push(path) } else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${path}.${k}`))
    }
    for (const [lang, t] of Object.entries(T)) walk(t, lang)
    expect(empties).toEqual([])
  })
  it('FAQ cavablarında {tel} yerlər uyğundur', () => {
    const count = (t) => t.faq.map(([, a]) => a.split('{tel}').length - 1)
    expect(count(T.ru)).toEqual(count(T.az))
  })
})

describe('məlumat uyğunluğu', () => {
  it('hər tamaşanın AZ/RU mətni, videosu və üz şəkli var', () => {
    for (const t of Object.values(T)) expect(t.thTales).toHaveLength(SHOWS.length)
    for (const s of SHOWS) for (const f of [s.src, s.poster]) expect(existsSync(`public${f}`), f).toBe(true)
  })
  it('fəaliyyət kartları ikon sayına uyğundur', () => {
    for (const t of Object.values(T)) expect(t.acts).toHaveLength(ICONS.length)
  })
  it('hər albomun adı hər dildə var (sıra və say eyni)', () => {
    for (const t of Object.values(T)) expect(t.albums).toHaveLength(ALBUMS.length)
  })
  it('albom qovluqlarının adları təkrarlanmır və URL üçün təhlükəsizdir', () => {
    const slugs = ALBUMS.map((a) => a.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/)
  })
  it('hər alboma aid ad və başlıq doludur', () => {
    for (const t of Object.values(T)) for (const a of t.albums) expect(a.filter((x) => x.trim())).toHaveLength(2)
  })
  it('menyu açarları hər dildə var', () => {
    for (const t of Object.values(T)) for (const [, k] of NAV_LINKS) expect(t.nav).toHaveProperty(k)
  })
  it('scroll-spy ləqəbləri mövcud menyu linkinə yönəlir', () => {
    const ids = NAV_LINKS.map(([id]) => id)
    for (const target of Object.values(SPY_ALIAS)) expect(ids).toContain(target)
  })
  it('kollektivdə hər vəzifə AZ və RU dilindədir', () => {
    for (const p of staff) expect(Object.keys(p.role)).toEqual(expect.arrayContaining(['az', 'ru']))
  })
})
