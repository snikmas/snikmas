import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleLayout } from '@/components/site/article-layout'
import { getPost, listPosts } from '@/lib/posts'
import { pageMetadata } from '@/lib/metadata'

type Props = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  return listPosts('en').map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug, 'en')
  if (!post) return {}

  return pageMetadata({
    title: `${post.title} — snikmas`,
    description: post.excerpt,
    path: `/writing/${slug}/`,
    locale: 'en',
    locales: getPost(slug, 'zh') ? ['en', 'zh'] : ['en'],
    published: post.dateTime,
  })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug, 'en')
  if (!post) notFound()

  const hasZh = getPost(slug, 'zh') !== null

  return (
    <ArticleLayout
      post={post}
      locale="en"
      alternateHref={hasZh ? `/zh/writing/${post.slug}` : '/zh/writing'}
    >
      <post.Component />
    </ArticleLayout>
  )
}
