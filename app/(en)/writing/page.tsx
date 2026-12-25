import { WritingIndex } from '@/components/site/writing-index'
import { siteCopy } from '@/components/site/data'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Writing — snikmas',
  description: siteCopy.en.writingIndex.description,
  path: '/writing/',
  locale: 'en',
})

export default function WritingIndexPage() {
  return <WritingIndex locale="en" />
}
