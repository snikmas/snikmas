import { WritingIndex } from '@/components/site/writing-index'
import { siteCopy } from '@/components/site/data'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: '文章 — snikmas',
  description: siteCopy.zh.writingIndex.description,
  path: '/writing/',
  locale: 'zh',
})

export default function ChineseWritingIndexPage() {
  return <WritingIndex locale="zh" />
}
