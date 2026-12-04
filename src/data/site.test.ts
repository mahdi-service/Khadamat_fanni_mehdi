import { describe, expect, it } from 'vitest'
import { findService, services, telHref } from './site'

describe('site data', () => {
  it('has unique service slugs', () => {
    const slugs = services.map((s) => s.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('finds services by exact slug only', () => {
    expect(findService('water-heater')?.slug).toBe('water-heater')
    expect(findService('unknown')).toBeUndefined()
  })

  it('uses an international tel link', () => {
    expect(telHref).toBe('tel:+989012070185')
  })
})
