export type Locale = 'en' | 'zh'

export const owner = {
  name: 'Mary',
  handle: 'snikmas',
  email: 'mary.snikk@gmail.com',
  github: 'https://github.com/snikmas',
  linkedin: 'https://www.linkedin.com/in/snikmas/',
  rednote: '1282530219',
}

export const siteCopy = {
  en: {
    localeName: 'English',
    htmlLang: 'en',
    nav: {
      writing: 'Writing',
      projects: 'Projects',
      toolkit: 'Toolkit',
      books: 'Books',
    },
    aboutLabel: 'About me',
    greeting: "Hi, I'm Mary",
    bio: 'I study computer science in China and build AI agents and Python backends. Lately I’ve been working on how agents pick up where they left off after an interruption.',
    note: 'Project notes, half-finished questions, and thoughts on programming, AI, books, and life between Russia and China.',
    socialLabel: 'Find me online',
    writingLabel: 'Latest writing',
    projectsLabel: 'Selected projects',
    toolkitLabel: 'Toolkit',
    allWriting: 'All writing',
    readMore: 'Read more',
    writingIndex: {
      title: 'Writing',
      description:
        'Notes on programming, AI, books, and life between Russia and China.',
      intro:
        'Project notes, questions I am still working through, and thoughts on programming, AI, books, and life between Russia and China.',
      empty: 'Nothing here yet.',
      allWritingShort: 'all writing',
      backToWriting: 'Back to writing',
    },
    booksIndex: {
      title: 'Books',
      description: 'Books I have read, am reading, and plan to read.',
      intro:
        'A running shelf: what I am reading now, what I have finished, and what is next. Short notes, no ratings.',
      sections: {
        reading: 'Currently reading',
        read: 'Read',
        planned: 'Planning to read',
        shelved: 'Shelved',
      },
      categories: {
        psychology: 'Psychology & cognition',
        people: 'Behavior & relationships',
        life: 'Life & meaning',
        writing: 'Writing & storytelling',
        programming: 'Programming & software design',
        fiction: 'Fiction',
      },
      filterLabel: 'Browse books by topic',
      allTopics: 'All',
      topicLabels: {
        psychology: 'Psychology',
        people: 'Relationships',
        life: 'Life',
        writing: 'Writing',
        programming: 'Programming',
        fiction: 'Fiction',
      },
      showAllPlanned: 'Show all planned books',
      showFewerPlanned: 'Show fewer planned books',
      empty: 'Nothing on the shelf yet.',
    },
  },
  zh: {
    localeName: '中文',
    htmlLang: 'zh-CN',
    nav: {
      writing: '文章',
      projects: '项目',
      toolkit: '技术栈',
      books: '读书',
    },
    aboutLabel: '关于我',
    greeting: '嗨，我是 Mary',
    bio: '我在中国读计算机科学，平时做 AI 智能体和 Python 后端开发。最近我在研究，任务中断后，智能体怎样才能从上次停下的地方继续。',
    note: '这里放项目笔记、还没想完的问题，以及关于编程、AI、读书和中俄生活的记录。',
    socialLabel: '社交主页',
    writingLabel: '最近写的',
    projectsLabel: '精选项目',
    toolkitLabel: '常用技术',
    allWriting: '全部文章',
    readMore: '阅读全文',
    writingIndex: {
      title: '文章',
      description: '关于编程、AI、读书和中俄生活的记录。',
      intro: '这里放项目笔记、还没想完的问题，以及关于编程、AI、读书和中俄生活的记录。',
      empty: '还没有中文文章。',
      allWritingShort: '全部文章',
      backToWriting: '返回文章列表',
    },
    booksIndex: {
      title: '读书',
      description: '我读过、在读和计划读的书。',
      intro: '一个持续更新的书架：在读的、读完的、计划读的。只写短笔记，不打分。',
      sections: {
        reading: '正在读',
        read: '读过',
        planned: '计划读',
        shelved: '搁置',
      },
      categories: {
        psychology: '心理与认知',
        people: '行为与人际关系',
        life: '生活与意义',
        writing: '写作与叙事',
        programming: '编程与软件设计',
        fiction: '小说',
      },
      filterLabel: '按主题浏览书籍',
      allTopics: '全部',
      topicLabels: {
        psychology: '心理',
        people: '人际关系',
        life: '生活',
        writing: '写作',
        programming: '编程',
        fiction: '小说',
      },
      showAllPlanned: '展开全部计划读的书',
      showFewerPlanned: '收起计划读的书',
      empty: '书架上还是空的。',
    },
  },
}

export const toolkit = [
  {
    label: { en: 'AI agents', zh: '智能体开发' },
    items: ['LangGraph', 'LangSmith', 'Pydantic'],
  },
  {
    label: { en: 'Semantic search', zh: '语义检索' },
    items: ['Sentence Transformers', 'ChromaDB'],
  },
  {
    label: { en: 'Backend', zh: '后端' },
    items: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic'],
  },
  {
    label: { en: 'Databases and queues', zh: '数据库与任务队列' },
    items: ['PostgreSQL', 'SQLite', 'Redis', 'RQ'],
  },
  {
    label: { en: 'Frontend', zh: '前端' },
    items: ['TypeScript', 'React', 'Next.js', 'Streamlit'],
  },
  {
    label: { en: 'Testing and delivery', zh: '测试与部署' },
    items: ['pytest', 'GitHub Actions', 'Docker', 'Linux'],
  },
]
