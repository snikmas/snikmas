import type { Locale } from '@/components/site/data'

type Localized = Record<Locale, string>
type Project = {
  slug: string
  title: Localized
  description: Localized
  repo: string
  tools: string[]
  links?: { label: Localized; href: string }[]
}

// Keep portfolio entries independent of GitHub pins. Each link leads to public work.
export const projects: Project[] = [
  {
    slug: 'gauge',
    title: { en: 'Gauge', zh: '拾安 Gauge' },
    description: {
      en: 'In 36 hours, our team built a robot that picks up small toy parts from preschool floors. I wrote the M-Claw skills and system prompt so teachers could use voice commands to tell the robot which objects were hazardous. We won first place at AIY Hackathon Shenzhen in 2026.',
      zh: '我们用 36 小时做了一台能捡起幼儿园地面玩具零件的机器人。我负责编写 M-Claw 的技能和系统提示词，让老师可以用语音调整物品的风险等级。团队获得了 2026 年 AIY 黑客松深圳站总冠军。',
    },
    repo: 'zhangjunxiangg/AIY2026-CUHKSZ',
    tools: ['M-Claw', 'M-Robots OS'],
    links: [
      { label: { en: 'My pull request', zh: '我的代码贡献' }, href: 'https://github.com/zhangjunxiangg/AIY2026-CUHKSZ/pull/1' },
      { label: { en: 'Results', zh: '获奖报道' }, href: 'https://m-robots.openatom.tech/explore/journalism/detail/618265854043361280' },
    ],
  },
  {
    slug: 'resolveai',
    title: { en: 'ResolveAI', zh: 'ResolveAI 客服工单系统' },
    description: {
      en: 'I built a support ticket system that assigns work to agents and tracks response deadlines. I put AI summaries on a separate queue so a slow model call wouldn’t hold up ticket routing.',
      zh: '我开发了一套客服工单系统，自动分配工单并跟踪响应时限。我把 AI 摘要任务放进独立队列，避免模型响应慢时影响派单。',
    },
    repo: 'snikmas/ai-customer-support-ticket-system',
    tools: ['FastAPI', 'PostgreSQL', 'Redis', 'RQ', 'React'],
  },
  {
    slug: 'document-summary',
    title: { en: 'Document summary and extraction', zh: '文档摘要与信息提取' },
    description: {
      en: 'I wanted to check where each answer came from. This app links extracted fields to the original text and keeps my corrections separate from the model’s output. You can try it offline.',
      zh: '我想知道模型提取的每个字段在原文中有什么依据。这个工具支持逐项对照原文，并分别保存模型输出和人工修改。可以离线试用。',
    },
    repo: 'snikmas/document-summary',
    tools: ['Python', 'FastAPI', 'Streamlit', 'SQLite'],
  },
  {
    slug: 'codex-watch',
    title: { en: 'codex-watch', zh: 'codex-watch' },
    description: {
      en: 'A local tool I wrote to estimate five hours of Codex usage from changes in the weekly percentage. It runs in the background and never blocks a session.',
      zh: '我写了一个本地工具，根据 Codex 每周用量百分比的变化估算过去五小时的用量。它在后台运行，不会中断会话。',
    },
    repo: 'snikmas/codex-watch',
    tools: ['Rust', 'Shell', 'Python'],
  },
  {
    slug: 'reckoning',
    title: { en: 'Reckoning', zh: 'Reckoning' },
    description: {
      en: 'I’m building a personal agent that remembers decisions across sessions. I can correct a draft before confirming it, then come back later to review what I decided.',
      zh: '我正在开发一个在本地保存决策记录的个人智能体。确认之前可以修改草稿，重新打开会话后也能回顾当时的决定。',
    },
    repo: 'snikmas/reckoning-3.0',
    tools: ['Python'],
  },
]
