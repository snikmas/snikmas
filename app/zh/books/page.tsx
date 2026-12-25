import { BooksIndex } from '@/components/site/books-index'
import { siteCopy } from '@/components/site/data'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: '读书 — snikmas',
  description: siteCopy.zh.booksIndex.description,
  path: '/books/',
  locale: 'zh',
})

export default function ChineseBooksIndexPage() {
  return <BooksIndex locale="zh" />
}
