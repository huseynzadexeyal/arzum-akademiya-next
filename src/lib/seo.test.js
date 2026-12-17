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
  it('başlıq və təsvir Google-da kəsilməyəcək uzunluqdadır', async () => {
    const { pageMetadata } = await load('')
    for (const lang of ['az', 'ru']) {
      const { title, description } = pageMetadata(lang)
      expect(title.length).toBeLessThanOrEqual(68)
      expect(description.length).toBeGreaterThanOrEqual(70)
      expect(description.length).toBeLessThanOrEqual(170)
    }
  })
  it('writes the Bing verification tag only when the code is set', async () => {
    const { pageMetadata } = await load('')
    expect(pageMetadata('az').other).not.toHaveProperty('msvalidate.01')
    vi.stubEnv('BING_SITE_VERIFICATION', ' ABC123 ')
    expect(pageMetadata('az').other['msvalidate.01']).toBe('ABC123')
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
    const [school, website, page] = data['@graph']
    expect(school.url).toBe('https://a.az/')
    expect(school.telephone).toMatch(/^\+994/)
    expect(school.geo).toMatchObject({ latitude: 40.469826, longitude: 49.829708 })
    expect(website.publisher['@id']).toBe(school['@id'])
    expect(page.about['@id']).toBe(school['@id'])
  })
  it('RU səhifəsi öz ünvanını, amma eyni bağçanı göstərir', async () => {
    const { jsonLd } = await load('https://a.az')
    const graph = (l) => JSON.parse(jsonLd(l))['@graph']
    expect(graph('ru')[2].url).toBe('https://a.az/ru/')
    expect(graph('ru')[0]['@id']).toBe(graph('az')[0]['@id'])
  })
  it('FAQ cavablarında {tel} yeri nömrə ilə dolur', async () => {
    const { jsonLd } = await load('')
    expect(jsonLd('az')).not.toContain('{tel}')
    expect(jsonLd('az')).toContain('051 429 65 63')
  })
})
