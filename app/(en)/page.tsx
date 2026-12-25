import { siteCopy } from '@/components/site/data'
import { HomePage } from '@/components/site/home-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Mary (snikmas) — AI agents and Python backends',
  description: siteCopy.en.bio,
  path: '/',
  locale: 'en',
})

export default function EnglishHomePage() {
  return <HomePage locale="en" />
}
