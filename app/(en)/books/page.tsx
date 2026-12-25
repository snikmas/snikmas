import { BooksIndex } from '@/components/site/books-index'
import { siteCopy } from '@/components/site/data'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Books — snikmas',
  description: siteCopy.en.booksIndex.description,
  path: '/books/',
  locale: 'en',
})

export default function BooksIndexPage() {
  return <BooksIndex locale="en" />
}
