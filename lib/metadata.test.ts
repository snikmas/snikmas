import { describe, expect, it } from 'vitest'
import { pageMetadata } from './metadata'
import { basePath } from './url'

const origin = 'https://snikmas.github.io' + basePath
const info = { title: 'Mary', description: 'About me', path: '/' }

describe('share links', () => {
  it('keeps the Pages base path and both homepages', () => {
    const meta = pageMetadata({ ...info, locale: 'zh' })
    expect(meta.alternates).toEqual({
      canonical: origin + '/zh/',
      languages: { en: origin + '/', 'zh-CN': origin + '/zh/' },
    })
    expect(meta.openGraph?.url).toBe(meta.alternates?.canonical)
    expect(meta.twitter?.title).toBe(info.title)
  })

  it('does not advertise translations that do not exist', () => {
    const meta = pageMetadata({
      ...info, locale: 'en', locales: ['en'], path: '/writing/example/', published: '2026-10-03',
    })
    expect(meta.alternates?.languages).toEqual({ en: origin + '/writing/example/' })
    expect(meta.openGraph).toMatchObject({ type: 'article', publishedTime: '2026-10-03' })
  })
})
