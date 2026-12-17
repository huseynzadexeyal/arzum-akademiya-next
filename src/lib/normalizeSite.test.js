import { describe, expect, it } from 'vitest'
import { normalizeSite } from '@/lib/normalizeSite.mjs'

describe('normalizeSite', () => {
  it.each([
    ['https://arzum.az', 'https://arzum.az'],
    [' https://arzum.az/ ', 'https://arzum.az'],
    ['https://arzum.az/ru/', 'https://arzum.az'],
    ['arzum-akademiya.vercel.app', 'https://arzum-akademiya.vercel.app'], // Vercel protokolsuz verir
    ['', ''], [undefined, ''], ['https://', ''], ['ftp://arzum.az', ''], ['iki söz', ''],
  ])('%j → %j', (input, out) => expect(normalizeSite(input)).toBe(out))
})
