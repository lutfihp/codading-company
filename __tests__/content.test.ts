import { describe, it, expect } from 'vitest'
import { content } from '@/lib/content'

describe('content catalog', () => {
  it('has identical keys in en and id locales', () => {
    const enKeys = Object.keys(content.en).sort()
    const idKeys = Object.keys(content.id).sort()
    expect(idKeys).toEqual(enKeys)
  })

  it('has no empty string values in en locale', () => {
    for (const [key, value] of Object.entries(content.en)) {
      expect(value, `en["${key}"] must not be empty`).not.toBe('')
    }
  })

  it('has no empty string values in id locale', () => {
    for (const [key, value] of Object.entries(content.id)) {
      expect(value, `id["${key}"] must not be empty`).not.toBe('')
    }
  })
})
