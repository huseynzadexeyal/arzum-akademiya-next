import { describe, expect, it } from 'vitest'
import { contact, googleMapsHref, wazeHref } from '@/data/contact'

describe('yol göstərişi linkləri', () => {
  it('Waze və Google Maps eyni yerə aparır', () => {
    const waze = new URL(wazeHref)
    const google = new URL(googleMapsHref)
    expect(waze.origin + waze.pathname).toBe('https://waze.com/ul')
    expect(waze.searchParams.get('q') ?? waze.searchParams.get('ll')).toBe(google.searchParams.get('destination'))
  })
  it('coords boşdur və ya "en, uzunluq" formasındadır', () => {
    expect(contact.coords).toMatch(/^$|^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/)
  })
})
