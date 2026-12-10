import { afterEach, describe, expect, it, vi } from 'vitest'

// SITE modul yüklənəndə oxunur, ona görə hər testdə modul yenidən yüklənir
async function load(site) {
  vi.resetModules()
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', site)
  return import('@/lib/seo')
}
afterEach(() => vi.unstubAllEnvs())

describe('pageMetadata', () => {
  it('domen yoxdursa canonical/hreflang/og:url yazmır (səhv ünvan Google-a zərərdir)', async () => {
    const { pageMetadata } = await load('')
    const m = pageMetadata('az')
    expect(m.alternates).toBeUndefined()
    expect(m.metadataBase).toBeUndefined()
    expect(m.openGraph.url).toBeUndefined()
  })
  it('domen varsa hər dil öz canonical-ını və hreflang cütünü alır', async () => {
    const { pageMetadata } = await load('https://nümunə.az/')
    const ru = pageMetadata('ru')
    expect(ru.metadataBase.href).toBe(new URL('https://nümunə.az').href)
    expect(ru.alternates.canonical).toBe('/ru/')
    expect(ru.alternates.languages).toMatchObject({ az: '/', ru: '/ru/', 'x-default': '/' })
    expect(ru.openGraph.locale).toBe('ru_RU')
  })
  it('AZ və RU başlıqları fərqlidir', async () => {
    const { pageMetadata } = await load('')
    expect(pageMetadata('az').title).not.toBe(pageMetadata('ru').title)
  })
})

describe('jsonLd', () => {
  it('etibarlı JSON-dur və </script> ilə bağlana bilməz', async () => {
    const { jsonLd } = await load('https://a.az')
    const s = jsonLd('az')
    expect(s).not.toMatch(/</)
    const data = JSON.parse(s)
    expect(data.url).toBe('https://a.az/')
    expect(data.telephone).toMatch(/^\+994/)
  })
})
