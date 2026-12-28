import type { PostMeta } from '@/lib/posts/types'

const meta: PostMeta = {
  slug: 'setup-your-own-vpn',
  date: '2026-09-18',
  category: 'Tech',
  title: {
    en: "How I set up a VPN on a $3 VPS",
    zh: '我花了 3 美元，给自己搭了个 VPN',
  },
  excerpt: {
    en: 'How I set up a VPN on an Ubuntu server, what each step does, and how I worked through the problems along the way.',
    zh: '我用的是 Ubuntu 和 AmneziaVPN。中间还遇到了一个挺奇怪的问题，SSH 握手的时候，到了交换密钥这一步就卡住了。',
  },
}

export default meta
