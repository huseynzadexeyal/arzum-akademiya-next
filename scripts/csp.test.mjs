import { describe, expect, it } from 'vitest'
import { addCsp, sha256 } from './csp-core.mjs'

const page = (body) => `<!DOCTYPE html><html><head><title>x</title></head><body>${body}</body></html>`

describe('addCsp', () => {
  it('daxili skriptin barmaq izini yazır, xarici və JSON-LD skriptləri saymır', () => {
    const html = addCsp(page('<script>self.a=1</script><script src="/x.js"></script><script type="application/ld+json">{"a":1}</script>'))
    expect(html).toContain(sha256('self.a=1'))
    expect(html).not.toContain(sha256('{"a":1}'))
    expect(html.match(/sha256-/g)).toHaveLength(1)
  })
  it('meta teqi <head>-in ilk elementidir (bütün skriptlərdən əvvəl)', () => {
    const html = addCsp(page('<script>1</script>'))
    expect(html.indexOf('http-equiv="Content-Security-Policy"')).toBeLessThan(html.indexOf('<title>'))
  })
  it('təkrar işlədiləndə dəyişmir', () => {
    const once = addCsp(page('<script>1</script>'))
    expect(addCsp(once)).toBe(once)
  })
  it('skript yoxdursa yalnız öz domenimizə icazə verir', () => {
    expect(addCsp(page(''))).toContain(`content="script-src 'self'; object-src 'none'; base-uri 'self'"`)
  })
})
