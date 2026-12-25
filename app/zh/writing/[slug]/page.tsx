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
  return listPosts('zh').map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug, 'zh')
  if (!post) return {}

  return pageMetadata({
    title: `${post.title} — snikmas`,
    description: post.excerpt,
    path: `/writing/${slug}/`,
    locale: 'zh',
    locales: getPost(slug, 'en') ? ['en', 'zh'] : ['zh'],
    published: post.dateTime,
  })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug, 'zh')
  if (!post) notFound()

  const hasEn = getPost(slug, 'en') !== null

  return (
    <ArticleLayout
      post={post}
      locale="zh"
      alternateHref={hasEn ? `/writing/${post.slug}` : '/writing'}
    >
      <post.Component />
    </ArticleLayout>
  )
}
