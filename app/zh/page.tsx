import { siteCopy } from '@/components/site/data'
import { HomePage } from '@/components/site/home-page'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Mary (snikmas) — AI 智能体与 Python 后端开发',
  description: siteCopy.zh.bio,
  path: '/',
  locale: 'zh',
})

export default function ChineseHomePage() {
  return <HomePage locale="zh" />
}
