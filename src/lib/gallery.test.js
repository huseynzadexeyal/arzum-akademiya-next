import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getAlbums } from '@/lib/gallery'
import { ALBUMS } from '@/data/albums'
import { optPath } from '../../scripts/media.mjs'

describe('getAlbums', () => {
  const root = mkdtempSync(join(tmpdir(), 'gal-'))
  mkdirSync(join(root, 'novruz'))
  for (const f of ['10.jpg', '2.jpg', '1.mp4', 'qeyd.txt', 'şəkil 3.webp']) writeFileSync(join(root, 'novruz', f), '')
  const albums = getAlbums(root)

  it('bütün albomları sıra ilə qaytarır (qovluğu olmayanlar boş)', () => {
    expect(albums.map((a) => a.slug)).toEqual(ALBUMS.map((a) => a.slug))
    expect(albums.find((a) => a.slug === 'yeni-il').items).toEqual([])
  })
  it('faylları rəqəm sırası ilə düzür, media olmayanı atır, video/şəkil ayırır', () => {
    const items = albums.find((a) => a.slug === 'novruz').items
    expect(items.map((i) => [i.type, decodeURIComponent(i.src.split('/').pop())])).toEqual([
      ['video', '1.mp4'], ['photo', '2.jpg'], ['photo', '10.jpg'], ['photo', 'şəkil 3.webp'],
    ])
  })
  it('WebP versiyası varsa onu, yoxdursa orijinalı göstərir', () => {
    const dir = mkdtempSync(join(tmpdir(), 'gal-'))
    for (const d of ['novruz', '_opt/novruz']) mkdirSync(join(dir, d), { recursive: true })
    for (const f of ['1.jpg', '2.jpg', `../_opt/${optPath('novruz', '1.jpg', 480)}`, `../_opt/${optPath('novruz', '1.jpg', 1600)}`]) writeFileSync(join(dir, 'novruz', f), '')
    const items = getAlbums(dir).find((a) => a.slug === 'novruz').items
    expect(items[0]).toEqual({ type: 'photo', src: '/gallery/_opt/novruz/1.jpg-1600.webp', thumb: '/gallery/_opt/novruz/1.jpg-480.webp' })
    expect(items[1]).toEqual({ type: 'photo', src: '/gallery/novruz/2.jpg', thumb: '/gallery/novruz/2.jpg' })
  })
  it('videonun üz şəkli (3.poster.jpg) ayrıca şəkil sayılmır, videoya bağlanır', () => {
    const dir = mkdtempSync(join(tmpdir(), 'gal-'))
    mkdirSync(join(dir, 'dersler'))
    for (const f of ['3.mp4', '3.poster.jpg', '4.mp4']) writeFileSync(join(dir, 'dersler', f), '')
    const items = getAlbums(dir).find((a) => a.slug === 'dersler').items
    expect(items).toEqual([
      { type: 'video', src: '/gallery/dersler/3.mp4', thumb: '/gallery/dersler/3.poster.jpg', poster: '/gallery/dersler/3.poster.jpg' },
      { type: 'video', src: '/gallery/dersler/4.mp4' },
    ])
  })
  it('fayl adlarını URL üçün kodlaşdırır (boşluq, Azərbaycan hərfləri)', () => {
    const src = albums.find((a) => a.slug === 'novruz').items[3].src
    expect(src).toBe(`/gallery/novruz/${encodeURIComponent('şəkil 3.webp')}`)
  })
})
