export type BookStatus = 'reading' | 'read' | 'planned' | 'shelved'
export type BookCategory = 'psychology' | 'people' | 'life' | 'writing' | 'programming' | 'fiction'

export type Book = {
  slug: string
  title: string
  author: string
  status: BookStatus
  category: BookCategory
  note: { en: string; zh?: string }
}

export const books: Book[] = [
  // 1. Psychology & cognition
  {
    slug: 'behave',
    title: 'Behave',
    author: 'Robert Sapolsky',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'The deepest answer to "why does a person actually do this?" — behavior traced from one second back to evolution and culture.',
      zh: '一个人为什么会这么做？从行为发生前一秒，一路往回追到文化和进化。',
    },
  },
  {
    slug: 'mindsight',
    title: 'Mindsight',
    author: 'Daniel J. Siegel',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'Noticing the script that is currently "living you" instead of automatically acting it out.',
      zh: '有些反应像是早就写好了的剧本。怎么才能在照着演下去之前，先意识到它的存在？',
    },
  },
  {
    slug: 'mistakes-were-made',
    title: 'Mistakes Were Made (But Not by Me)',
    author: 'Carol Tavris, Elliot Aronson',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'Cognitive dissonance and self-justification — what people do after a bad decision to protect their self-image.',
      zh: '做了一个糟糕的决定以后，人会怎么说服自己，其实当时没做错？讲认知失调和自我辩护。',
    },
  },
  {
    slug: 'influence',
    title: 'Influence',
    author: 'Robert Cialdini',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'Reciprocity, social proof, authority, scarcity — how environments change behavior without coercion.',
      zh: '互惠、从众、权威、稀缺。没人逼你，怎么就改变主意了？',
    },
  },
  {
    slug: 'the-righteous-mind',
    title: 'The Righteous Mind',
    author: 'Jonathan Haidt',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'Why intelligent people sincerely believe completely different things — moral intuition precedes rational explanation.',
      zh: '两个都很聪明的人，为什么会对完全相反的观点深信不疑？道德直觉往往走在理性解释前面。',
    },
  },
  {
    slug: 'the-elephant-in-the-brain',
    title: 'The Elephant in the Brain',
    author: 'Kevin Simler, Robin Hanson',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'Hidden motives behind what people say motivates them: status, signalling, social competition.',
      zh: '地位、想让别人怎么看自己、和别人竞争。有些动机，连我们自己都不太愿意承认。',
    },
  },
  {
    slug: 'the-status-game',
    title: 'The Status Game',
    author: 'Will Storr',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'How status shapes identity, groups, internet behavior, ambition and why groups become strange.',
      zh: '地位会怎么影响我们的身份认同、野心和网上的行为？为什么人一抱团就容易变得奇怪？',
    },
  },
  {
    slug: 'livewired',
    title: 'Livewired',
    author: 'David Eagleman',
    status: 'planned',
    category: 'psychology',
    note: {
      en: 'Neuroplasticity — how the brain continually rewires itself around incoming information and changing demands.',
      zh: '大脑会随着新信息和新需求不断调整自己的连接，这就是神经可塑性。',
    },
  },

  // 2. Human behavior, relationships & social dynamics
  {
    slug: 'never-eat-alone',
    title: 'Never Eat Alone',
    author: 'Keith Ferrazzi, Tahl Raz',
    status: 'read',
    category: 'people',
    note: {
      en: 'Building genuine relationships through generosity, shared meals and staying in touch.',
      zh: '通过慷慨相助、共进餐食和保持联系，建立真诚的人际关系。',
    },
  },
  {
    slug: 'games-people-play',
    title: 'Games People Play',
    author: 'Eric Berne',
    status: 'read',
    category: 'people',
    note: {
      en: 'Transactional analysis and the recurring interpersonal "games" people unconsciously enact.',
      zh: '交互分析，以及人们无意识反复上演的人际“游戏”。',
    },
  },
  {
    slug: 'what-do-you-say-after-you-say-hello',
    title: 'What Do You Say After You Say Hello?',
    author: 'Eric Berne',
    status: 'planned',
    category: 'people',
    note: {
      en: "Berne's deeper treatment of life scripts: early narratives that shape later choices and relationships.",
      zh: '伯恩继续谈人生脚本。小时候形成的故事，后来怎么影响了我们的选择和人际关系？',
    },
  },
  {
    slug: 'how-to-know-a-person',
    title: 'How to Know a Person',
    author: 'David Brooks',
    status: 'planned',
    category: 'people',
    note: {
      en: 'Attention, listening, conversation — actually seeing another person, not merely explaining them.',
      zh: '怎样通过观察、倾听和聊天，真正了解眼前这个人？',
    },
  },
  {
    slug: 'the-good-life',
    title: 'The Good Life',
    author: 'Robert Waldinger, Marc Schulz',
    status: 'planned',
    category: 'people',
    note: {
      en: 'Lessons from the Harvard Study of Adult Development: connection over money or status.',
      zh: '哈佛成人发展研究里，人与人的关系比金钱和地位更重要。',
    },
  },
  {
    slug: 'nonviolent-communication',
    title: 'Nonviolent Communication',
    author: 'Marshall Rosenberg',
    status: 'planned',
    category: 'people',
    note: {
      en: 'Separating observation, feelings, needs and requests — a protocol for when two people read the same event differently.',
      zh: '同一件事，两个人的理解完全不同。这时候可以试试把观察、感受、需要和请求分开说。',
    },
  },
  {
    slug: 'barking-up-the-wrong-tree',
    title: 'Barking Up the Wrong Tree',
    author: 'Eric Barker',
    status: 'planned',
    category: 'people',
    note: {
      en: 'Research and stories on success, persistence and social connection — psychology applied to practical life questions.',
      zh: '关于成功、坚持和人际关系的研究和故事。看看心理学怎么回答日常生活里的问题。',
    },
  },
  {
    slug: 'the-culture-map',
    title: 'The Culture Map',
    author: 'Erin Meyer',
    status: 'planned',
    category: 'people',
    note: {
      en: 'How trust, feedback, hierarchy and disagreement differ across cultures — directly relevant to living between Russia and China.',
      zh: '怎么建立信任、提意见、跟上级打交道、表达分歧？在俄罗斯和中国生活过，对这些文化差异尤其好奇。',
    },
  },

  // 3. Life, meaning, agency & mental models
  {
    slug: 'four-thousand-weeks',
    title: 'Four Thousand Weeks',
    author: 'Oliver Burkeman',
    status: 'planned',
    category: 'life',
    note: {
      en: 'Life is radically finite — what actually deserves your time, rather than optimizing every minute.',
      zh: '人生就这么长。比起琢磨怎么把每分钟都用满，我更想知道什么值得花时间。',
    },
  },
  {
    slug: 'mans-search-for-meaning',
    title: "Man's Search for Meaning",
    author: 'Viktor Frankl',
    status: 'reading',
    category: 'life',
    note: {
      en: 'Meaning, suffering and responsibility — a serious counterweight to modern self-help.',
      zh: '人怎么面对痛苦、承担责任，又怎么找到活着的意义？和现在很多自助书的切入点很不一样。',
    },
  },
  {
    slug: 'how-to-fail-at-almost-everything',
    title: 'How to Fail at Almost Everything and Still Win Big',
    author: 'Scott Adams',
    status: 'read',
    category: 'life',
    note: {
      en: 'Systems instead of goals, skill stacking and increasing your exposure to luck.',
      zh: '建立能长期运转的系统，把几种技能组合起来，也给自己多创造点碰上好运的机会。',
    },
  },
  {
    slug: 'poor-charlies-almanack',
    title: "Poor Charlie's Almanack",
    author: 'Charlie Munger',
    status: 'planned',
    category: 'life',
    note: {
      en: 'Mental models, incentives and avoiding predictable stupidity — principles that transfer between domains.',
      zh: '思维模型、激励机制，还有怎么少犯那些本来就能预料到的错。很多原理换个领域照样有用。',
    },
  },
  {
    slug: 'the-creative-act',
    title: 'The Creative Act',
    author: 'Rick Rubin',
    status: 'planned',
    category: 'life',
    note: {
      en: 'Creativity as attention and taste — building a life around things you genuinely care about.',
      zh: '注意力、品味和创造力。怎么让自己真正在乎的事，在生活里占更多的位置？',
    },
  },
  {
    slug: 'the-happiness-hypothesis',
    title: 'The Happiness Hypothesis',
    author: 'Jonathan Haidt',
    status: 'planned',
    category: 'life',
    note: {
      en: 'Ancient ideas about happiness examined through modern psychology — a bridge between the two.',
      zh: '用现代心理学重新看看古人对幸福的理解。',
    },
  },
  {
    slug: 'die-with-zero',
    title: 'Die With Zero',
    author: 'Bill Perkins',
    status: 'planned',
    category: 'life',
    note: {
      en: 'Using money to maximize meaningful experiences instead of automatically maximizing net worth.',
      zh: '怎么花钱才能多一些值得回忆的经历？存款数字当然也可以一直涨，但然后呢？',
    },
  },
  {
    slug: 'stolen-focus',
    title: 'Stolen Focus',
    author: 'Johann Hari',
    status: 'read',
    category: 'life',
    note: {
      en: 'Why sustained attention is getting harder — technology, sleep, stress and incentives.',
      zh: '为什么越来越难长时间专心做一件事？从技术、睡眠、压力和激励机制里找原因。',
    },
  },

  // 4. Writing, storytelling & content
  {
    slug: 'on-writing-well',
    title: 'On Writing Well',
    author: 'William Zinsser',
    status: 'reading',
    category: 'writing',
    note: {
      en: 'Clear nonfiction: simplicity, clutter, voice, structure and revision. The best starting point for this site.',
      zh: '写非虚构文章，怎么删掉废话、安排结构、改稿，还能保留自己的语气？很适合拿来练习写这个博客。',
    },
  },
  {
    slug: 'made-to-stick',
    title: 'Made to Stick',
    author: 'Chip Heath, Dan Heath',
    status: 'planned',
    category: 'writing',
    note: {
      en: 'Why some ideas survive — knowing something is different from making another person remember it.',
      zh: '自己懂了，和能让别人记住，真是两回事。为什么有些想法能一直流传下去？',
    },
  },
  {
    slug: 'storyworthy',
    title: 'Storyworthy',
    author: 'Matthew Dicks',
    status: 'planned',
    category: 'writing',
    note: {
      en: 'Finding meaningful stories in ordinary life and structuring them around change.',
      zh: '从日常生活里找故事，看看发生了什么变化，再围绕它来写。',
    },
  },
  {
    slug: 'several-short-sentences-about-writing',
    title: 'Several Short Sentences About Writing',
    author: 'Verlyn Klinkenborg',
    status: 'planned',
    category: 'writing',
    note: {
      en: 'Constructing good sentences and distrusting autopilot writing habits.',
      zh: '一句话怎么才算写得好？还有，怎么发现那些自己写顺手了的套话？',
    },
  },
  {
    slug: 'everybody-writes',
    title: 'Everybody Writes',
    author: 'Ann Handley',
    status: 'planned',
    category: 'writing',
    note: {
      en: 'Practical writing for websites and newsletters — a bridge between craft and internet publishing.',
      zh: '给网站和邮件通讯写文章时用得上的技巧。',
    },
  },
  {
    slug: 'show-your-work',
    title: 'Show Your Work!',
    author: 'Austin Kleon',
    status: 'planned',
    category: 'writing',
    note: {
      en: 'Sharing process and learning publicly — publishing before you feel like an expert.',
      zh: '还没觉得自己算得上专家，也可以把学习和做东西的过程分享出来。',
    },
  },
  {
    slug: 'bird-by-bird',
    title: 'Bird by Bird',
    author: 'Anne Lamott',
    status: 'planned',
    category: 'writing',
    note: {
      en: 'Bad first drafts, fear and perfectionism — for when you judge a post before you have written it.',
      zh: '初稿写得烂、害怕写不好、追求完美。适合文章还没写完就开始挑自己毛病的时候读。',
    },
  },

  // 5. Programming & software design
  {
    slug: 'a-philosophy-of-software-design',
    title: 'A Philosophy of Software Design',
    author: 'John Ousterhout',
    status: 'reading',
    category: 'programming',
    note: {
      en: 'Complexity, deep modules, design judgment — agents write lines fast; you still judge whether they created complexity.',
      zh: '复杂度、深模块和设计判断。AI 写代码很快，至于它有没有把问题搞复杂，还是得自己判断。',
    },
  },
  {
    slug: 'computer-networks-a-systems-approach',
    title: 'Computer Networks: A Systems Approach',
    author: 'Larry Peterson, Bruce Davie',
    status: 'reading',
    category: 'programming',
    note: {
      en: 'Networking from first principles — how the internet actually works, end to end. Free to read online.',
      zh: '从最基本的原理讲起，数据是怎么从互联网的一端传到另一端的？可以在线免费读。',
    },
  },
  {
    slug: 'the-pragmatic-programmer',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt, David Thomas',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'Durable engineering habits independent of any current framework. Read in my first year.',
      zh: '换了框架也用得上的工程习惯。我大一读的。',
    },
  },
  {
    slug: 'refactoring',
    title: 'Refactoring',
    author: 'Martin Fowler',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'AI makes rewriting cheap — this teaches what a safe structural improvement actually is.',
      zh: '有了 AI，重写代码容易多了。可怎么才能在不改变行为的前提下，安全地改进代码结构？',
    },
  },
  {
    slug: 'designing-data-intensive-applications',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'Storage, replication, consistency — the trade-offs underneath the APIs agents know.',
      zh: '存储、复制和一致性。智能体会调用的那些 API，底下到底做了哪些取舍？',
    },
  },
  {
    slug: 'domain-driven-design',
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'Ubiquitous language, bounded contexts — forces you to model the right problem, not a clean-looking wrong one.',
      zh: '通用语言和限界上下文。模型建得再漂亮，也得先搞清楚自己在解决什么问题。',
    },
  },
  {
    slug: 'working-effectively-with-legacy-code',
    title: 'Working Effectively with Legacy Code',
    author: 'Michael Feathers',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'Safely changing ugly, untested systems through seams and tests — where coding agents will increasingly work.',
      zh: '面对一堆没测试、又不好改的老代码，怎么找到切入点、补上测试，再安全地动手？写代码的智能体也会越来越常碰到这种情况。',
    },
  },
  {
    slug: 'the-design-of-design',
    title: 'The Design of Design',
    author: 'Frederick P. Brooks',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'What design itself is — constraints, iteration, conceptual integrity. For when humans make decisions and agents implement.',
      zh: '约束、迭代和概念完整性。人做决定、智能体负责实现的时候，设计到底是什么？',
    },
  },
  {
    slug: 'architecture-patterns-with-python',
    title: 'Architecture Patterns with Python',
    author: 'Harry Percival, Bob Gregory',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'Domain models, repositories, unit of work — the bridge from abstract design books to real Python backends.',
      zh: '领域模型、仓储和工作单元。抽象的设计概念落到 Python 后端里，代码到底长什么样？',
    },
  },
  {
    slug: 'release-it',
    title: 'Release It!',
    author: 'Michael Nygard',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'Production failure modes and stability patterns — software that passes tests but collapses in production.',
      zh: '测试全过了，一上线还是崩了。看看生产环境里常见的故障，以及怎么让系统更稳。',
    },
  },
  {
    slug: 'software-engineering-at-google',
    title: 'Software Engineering at Google',
    author: 'Titus Winters, Tom Manshreck, Hyrum Wright',
    status: 'planned',
    category: 'programming',
    note: {
      en: 'The difference between "code works" and "a codebase remains healthy" over years.',
      zh: '代码今天能跑，和几年后还好维护，中间差了什么？',
    },
  },

  // Already read
  {
    slug: '12-rules-for-life',
    title: '12 Rules for Life',
    author: 'Jordan B. Peterson',
    status: 'read',
    category: 'life',
    note: {
      en: 'An antidote to chaos: twelve practical rules mixing clinical psychology, myth and personal responsibility.',
      zh: '从临床心理学、神话和个人责任谈起，给混乱的生活整理出十二条实用法则。',
    },
  },
  {
    slug: 'the-let-them-theory',
    title: 'The Let Them Theory',
    author: 'Mel Robbins',
    status: 'read',
    category: 'people',
    note: {
      en: 'Let people do what they do and focus on your own response — a simple tool for letting go of control.',
      zh: '别人要怎么做，就让他们去做。自己能决定的是怎么回应。',
    },
  },
  {
    slug: 'the-count-of-monte-cristo',
    title: 'The Count of Monte Cristo',
    author: 'Alexandre Dumas',
    status: 'read',
    category: 'fiction',
    note: {
      en: "Dumas' revenge epic — betrayal, patience and reinvention. Long, and worth it.",
      zh: '大仲马的复仇史诗——背叛、耐心与自我重塑。很长，但值得。',
    },
  },
  {
    slug: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    status: 'read',
    category: 'life',
    note: {
      en: 'Tiny changes compound — the habit-building handbook: cues, environment, identity.',
      zh: '一点点改变积累起来会怎样？从提示、环境和身份认同聊习惯的养成。',
    },
  },
  {
    slug: 'dont-believe-everything-you-feel',
    title: "Don't Believe Everything You Feel",
    author: 'Robert L. Leahy',
    status: 'read',
    category: 'psychology',
    note: {
      en: "A CBT workbook: thoughts aren't facts — spotting and reframing automatic thinking patterns.",
      zh: '一本认知行为疗法练习册。怎样发现脑子里自动冒出来的想法，换个角度看它们？',
    },
  },
  {
    slug: 'the-defining-decade',
    title: 'The Defining Decade',
    author: 'Meg Jay',
    status: 'read',
    category: 'life',
    note: {
      en: 'Why your twenties matter — decisions about work, love and identity compound early.',
      zh: '为什么二十多岁这几年很重要？工作、感情和自我认同上的选择，很早就开始互相影响了。',
    },
  },
  {
    slug: 'uncle-petros-and-goldbachs-conjecture',
    title: "Uncle Petros and Goldbach's Conjecture",
    author: 'Apostolos Doxiadis',
    status: 'planned',
    category: 'fiction',
    note: {
      en: "A novel about a mathematician who sacrifices his life to proving Goldbach's Conjecture — genius, obsession and the cost of chasing an unsolvable problem.",
      zh: '一个数学家把一辈子花在证明哥德巴赫猜想上。关于天才、执念，还有追逐一道悬而未决的难题所要付出的代价。',
    },
  },
]
