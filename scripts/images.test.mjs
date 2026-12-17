import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, utimesSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const SCRIPT = fileURLToPath(new URL('./images.mjs', import.meta.url))
const PHOTO = 'public/gallery/novruz/1.jpg'
const THUMB = 'public/gallery/_opt/novruz/1.jpg-480.webp'

describe('images.mjs', () => {
  let root
  const run = () => execFileSync(process.execPath, [SCRIPT], { cwd: root, encoding: 'utf8' })
  const photo = (file, background, width = 60, height = 60) =>
    sharp({ create: { width, height, channels: 3, background } }).jpeg().toFile(join(root, file))
  const firstPixel = async (file) => [...(await sharp(join(root, file)).raw().toBuffer()).subarray(0, 3)]

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'img-'))
    for (const d of ['public/gallery/novruz', 'public/videos', 'public/photos/staff']) mkdirSync(join(root, d), { recursive: true })
  })
  afterEach(() => rmSync(root, { recursive: true, force: true }))

  it('replaces the WebP when a photo is swapped for one with an older date', async () => {
    await photo(PHOTO, 'red')
    run()
    await photo(PHOTO, 'blue')
    const old = new Date('2025-05-01')
    utimesSync(join(root, PHOTO), old, old)
    run()
    const [r, , b] = await firstPixel(THUMB)
    expect(b).toBeGreaterThan(200)
    expect(r).toBeLessThan(50)
  })

  it('skips photos that have not changed', async () => {
    await photo(PHOTO, 'red')
    expect(run()).toContain('2 WebP')
    expect(run()).not.toContain('WebP')
  })

  it('keeps portrait theatre posters 400px wide', async () => {
    await photo('public/videos/a.jpg', 'red', 480, 854)
    run()
    const { width, height } = await sharp(join(root, 'public/videos/a-400.webp')).metadata()
    expect([width, height]).toEqual([400, 712])
  })

  it('removes the WebP of a deleted photo', async () => {
    await photo(PHOTO, 'red')
    run()
    rmSync(join(root, PHOTO))
    run()
    expect(existsSync(join(root, THUMB))).toBe(false)
  })
})
