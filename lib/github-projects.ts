import type { Locale } from '@/components/site/data'

type Localized = Record<Locale, string>
export type Project = {
  slug: string
  title: Localized
  description: Localized
  repo?: string
  note?: { title: Localized; body: Localized }
  article?: { slug: string; label: Localized }
  tools: string[]
  links?: { label: Localized; href: string }[]
}

// Keep portfolio entries independent of GitHub pins. Each link leads to public work.
export const projects: Project[] = [
  {
    slug: 'gauge',
    title: { en: 'Gauge', zh: '拾安 Gauge' },
    description: {
      en: 'In 36 hours, we built a robot that picks up tiny toy parts from preschool floors. I wrote the M-Claw skills and system prompt so teachers could flag hazards by voice. We won first place at AIY Hackathon Shenzhen 2026.',
      zh: '我们花了 36 小时，做了个能捡起幼儿园地上小玩具零件的机器人。我写了 M-Claw 技能和系统提示词，让老师能用语音调整物品的风险等级。我们拿了 2026 年 AIY 黑客松深圳站第一名。',
    },
    repo: 'zhangjunxiangg/AIY2026-CUHKSZ',
    tools: ['M-Claw', 'M-Robots OS'],
    links: [
      { label: { en: 'My pull request', zh: '我的代码贡献' }, href: 'https://github.com/zhangjunxiangg/AIY2026-CUHKSZ/pull/1' },
      { label: { en: 'Results', zh: '获奖报道' }, href: 'https://m-robots.openatom.tech/explore/journalism/detail/618265854043361280' },
    ],
  },
  {
    slug: 'lumio',
    title: { en: 'Lumio', zh: '知渡 Lumio' },
    description: {
      en: 'I’m building an app for students in China who want to study abroad. Say you’ve found a master’s programme you like and a scholarship that might cover it. Does it apply to your intake? And what do you actually need to prepare?',
      zh: '我在给国内准备留学的同学做一个应用。比如，你看中了一个硕士项目，又找到一项奖学金。你申请的这一届能拿吗？接下来到底要准备什么？',
    },
    tools: ['Python', 'LangGraph', 'Next.js'],
    note: {
      title: { en: 'What happens when I save a programme?', zh: '收藏项目之后呢？' },
      body: {
        en: 'I save the programme together with the intake. That gives me a checklist for that particular application. If I ask the assistant what I still need to do, it can look at the same records I see in the app. I don’t have to explain my plans all over again.',
        zh: '收藏时，我会把项目和入学时间一起存下来，这样每份申请都有自己的准备清单。问助手“我还差什么？”时，它能查到我在页面上看到的那份记录，省得我每次都从头讲一遍。',
      },
    },
  },
  {
    slug: 'resolveai',
    title: { en: 'ResolveAI', zh: 'ResolveAI 客服工单系统' },
    description: {
      en: 'I built a support ticket system where a slow AI summary won’t hold up ticket routing. The tricky part was figuring out when it’s safe to retry. If a worker dies halfway through a request, the model might have already answered.',
      zh: '为了不让模型拖慢派单，我把工单摘要放进了单独的队列。麻烦的是，什么时候可以安全地重试？后台进程中途挂了，模型那边可能已经返回了结果。',
    },
    repo: 'snikmas/ai-customer-support-ticket-system',
    links: [
      { label: { en: 'How I handle retries', zh: '我的重试逻辑（英文）' }, href: 'https://github.com/snikmas/ai-customer-support-ticket-system/blob/main/docs/ARCHITECTURE.md#request-walkthroughs' },
    ],
    tools: ['FastAPI', 'PostgreSQL', 'Redis', 'RQ', 'React'],
  },
  {
    slug: 'interview-agent',
    title: { en: 'Interview Agent', zh: 'Interview Agent 面试练习' },
    description: {
      en: '“How long would you set the expiration time?” The expiration time of what? I’m building an agent for practising tech interviews in China. Turns out a list of interview questions is pretty useless if you lose the context behind the follow-ups.',
      zh: '“那你会把过期时间设成多久？”等一下，什么东西的过期时间？我在做一个用国内面经练习技术面试的智能体。把追问单独拎出来放进题库，连题目都可能看不懂。',
    },
    tools: ['Python', 'Sentence Transformers', 'ChromaDB'],
    article: {
      slug: 'data-pipeline-design',
      label: { en: 'How I built the question bank', zh: '我是怎么做题库的（英文）' },
    },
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

export const otherProjects: Project[] = [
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
      en: 'I used the change in my weekly Codex usage to estimate how much of the old five-hour allowance I’d used. It runs in the background and never blocks a session.',
      zh: '我写了个本地工具，根据 Codex 每周用量百分比的变化，估算自己消耗了多少旧版的五小时额度。它在后台运行，不会中断会话。',
    },
    repo: 'snikmas/codex-watch',
    tools: ['Rust', 'Shell', 'Python'],
  },
]
