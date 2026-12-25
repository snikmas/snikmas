import type { Metadata } from 'next'
import type { Locale } from '@/components/site/data'
import { localePrefix, siteUrl } from './url'

type PageInfo = {
  title: string
  description: string
  path: string
  locale: Locale
  locales?: Locale[]
  published?: string
}

export function pageMetadata({
  title, description, path, locale, locales = ['en', 'zh'], published,
}: PageInfo): Metadata {
  const urlFor = (lang: Locale) =>
    new URL(siteUrl(localePrefix(lang) + path), 'https://snikmas.github.io').href
  const canonical = urlFor(locale)
  const languages = Object.fromEntries(
    locales.map((lang) => [lang === 'zh' ? 'zh-CN' : 'en', urlFor(lang)]),
  )
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'snikmas',
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      ...(published
        ? { type: 'article', publishedTime: published, authors: ['Mary'] }
        : { type: 'website' }),
    },
    twitter: { card: 'summary', title, description },
  }
}
