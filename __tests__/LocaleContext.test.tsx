import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { LocaleProvider, useLocale, useI18n } from '@/lib/LocaleContext'
import { type ReactNode } from 'react'

const wrapper = ({ children }: { children: ReactNode }) => (
  <LocaleProvider>{children}</LocaleProvider>
)

describe('LocaleContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('defaults to en locale', () => {
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(result.current[0]).toBe('en')
  })

  it('returns the correct en string via useI18n', () => {
    const { result } = renderHook(() => useI18n(), { wrapper })
    expect(result.current('nav.about')).toBe('About')
  })

  it('returns the correct id string after switching locale', () => {
    const { result } = renderHook(
      () => ({ locale: useLocale(), t: useI18n() }),
      { wrapper }
    )
    act(() => result.current.locale[1]('id'))
    expect(result.current.t('nav.about')).toBe('Tentang')
  })

  it('persists locale choice to localStorage', () => {
    const { result } = renderHook(() => useLocale(), { wrapper })
    act(() => result.current[1]('id'))
    expect(localStorage.getItem('codading_lang')).toBe('id')
  })

  it('reads locale from localStorage on mount', () => {
    localStorage.setItem('codading_lang', 'id')
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(result.current[0]).toBe('id')
  })

  it('falls back to key name for unknown keys', () => {
    const { result } = renderHook(() => useI18n(), { wrapper })
    expect(result.current('nonexistent.key')).toBe('nonexistent.key')
  })
})
