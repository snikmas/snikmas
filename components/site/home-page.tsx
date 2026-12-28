import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, Mail } from 'lucide-react'
import { projects, otherProjects, type Project } from '@/lib/github-projects'
import { listPosts } from '@/lib/posts'
import { localePrefix, siteUrl } from '@/lib/url'
import { type Locale, owner, siteCopy, toolkit } from './data'
import { SiteHeader } from './site-header'

const socialLinks = [
  { label: 'GitHub', href: owner.github, icon: Code2 },
  { label: 'LinkedIn', href: owner.linkedin, icon: BriefcaseBusiness },
  { label: 'Email', href: `mailto:${owner.email}`, icon: Mail },
]

const rednoteLink = {
  label: '小红书',
  href: `https://www.xiaohongshu.com/search_result?keyword=${owner.rednote}`,
  icon: BookOpen,
}

function Section({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className="site-section scroll-mt-24 grid gap-6 border-t border-border py-12 md:grid-cols-[9rem_1fr] md:gap-12 md:py-16"
    >
      <h2 className="section-label text-sm font-medium text-muted-foreground">{label}</h2>
      <div>{children}</div>
    </section>
  )
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const prefix = localePrefix(locale)
  // Keep the Interview Agent article in the archive only.
  const writingPosts = listPosts(locale).filter((post) => post.slug !== 'data-pipeline-design')
  const links = locale === 'zh'
    ? [...socialLinks.slice(0, 2), rednoteLink, ...socialLinks.slice(2)]
    : socialLinks

  return (
    <div className="dir-journal min-h-svh bg-background text-foreground" lang={copy.htmlLang}>
      <SiteHeader locale={locale} />

      <main className="mx-auto w-full max-w-5xl px-6 pb-20 lg:px-10">
        <section id="about" className="scroll-mt-24 pt-10 md:pt-14">
          <div className="grid items-end gap-5 md:grid-cols-[1fr_13rem] md:gap-14 lg:grid-cols-[1fr_15rem]">
            <div className="max-w-2xl pb-12 md:pb-16">
              <p className="section-label text-sm font-medium text-muted-foreground">{copy.aboutLabel}</p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.12] tracking-[-0.035em] text-balance md:text-5xl">
                {copy.greeting}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-foreground/90">{copy.bio}</p>
              <p className="mt-3 max-w-xl leading-7 text-muted-foreground">{copy.note}</p>

              <div className="mt-7 flex flex-wrap items-center gap-2" aria-label={copy.socialLabel}>
                {links.map(({ label, href, icon: Icon, ...rest }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') || 'blank' in rest ? '_blank' : undefined}
                    rel={href.startsWith('http') || 'blank' in rest ? 'noreferrer' : undefined}
                    className="social-link inline-flex min-h-11 items-center gap-2 text-sm"
                  >
                    <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="avatar-wrap -mt-6 h-56 w-40 justify-self-end sm:-mt-10 sm:h-64 sm:w-44 md:mt-0 md:h-72 md:w-52 lg:h-80 lg:w-60">
              <Image
                src={siteUrl('/mary-avatar-pixel-v2.webp')}
                alt={locale === 'zh' ? 'Mary 的像素风头像' : 'Pixel-art avatar of Mary'}
                width={1024}
                height={1536}
                priority
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 208px, 176px"
                className="avatar-sprite h-full w-full object-contain object-bottom"
              />
              <div className="avatar-step" aria-hidden="true" />
            </div>
          </div>
        </section>

        <Section id="projects" label={copy.projectsLabel}>
          <ProjectList entries={projects} locale={locale} />
          <details className="border-t border-border pt-4">
            <summary className="cursor-pointer text-sm font-medium text-accent">
              {copy.otherProjects}
            </summary>
            <div className="pt-6">
              <ProjectList entries={otherProjects} locale={locale} />
            </div>
          </details>
        </Section>

        <Section id="toolkit" label={copy.toolkitLabel}>
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {toolkit.map((group) => (
              <div key={group.label.en}>
                <dt className="text-sm font-medium">{group.label[locale]}</dt>
                <dd className="mt-2 leading-7 text-muted-foreground">{(locale === 'zh' && group.zhItems ? group.zhItems : group.items).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {writingPosts.length > 0 && (
          <Section id="writing" label={copy.writingLabel}>
            <div className="divide-y divide-border">
              {writingPosts.slice(0, 3).map((post) => (
                <article key={post.slug} className="group max-w-2xl py-8 first:pt-0 last:pb-0">
                  <p className="text-sm text-muted-foreground">
                    <time dateTime={post.dateTime}>{post.date}</time>
                    <span aria-hidden="true"> · </span>
                    {post.languages.join(' · ')}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    <Link href={`${prefix}/writing/${post.slug}`} className="title-link inline-flex min-h-11 items-center">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{post.excerpt}</p>
                  <Link
                    href={`${prefix}/writing/${post.slug}`}
                    className="title-link mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
                    aria-label={`${copy.readMore}: ${post.title}`}
                  >
                    {copy.readMore}
                    <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
            <Link
              href={`${prefix}/writing`}
              className="title-link mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium"
            >
              {copy.allWriting}
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </Section>
        )}

        <footer className="border-t border-border py-6 text-sm text-muted-foreground">
          <span>© 2026 {owner.name}</span>
        </footer>
      </main>
    </div>
  )
}

function ProjectList({ entries, locale }: { entries: Project[]; locale: Locale }) {
  return (
    <div className="divide-y divide-border">
      {entries.map((project) => {
        const { slug, tools, description, repo, note, article } = project
        const title = project.title[locale]
        const links = repo
          ? [
              { label: { en: 'View code', zh: '查看源码' }, href: `https://github.com/${repo}` },
              ...(project.links ?? []),
            ]
          : []
        return (
          <article key={slug} id={slug} className="scroll-mt-5 py-7 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="text-sm text-muted-foreground">{tools.join(' · ')}</p>
            </div>
            <p className="mt-2 max-w-2xl leading-7 text-foreground/85">{description[locale]}</p>
            {note && (
              <details className="mt-1 max-w-2xl">
                <summary className="cursor-pointer py-3 text-sm font-medium text-accent hover:underline">
                  {note.title[locale]}
                </summary>
                <p className="border-l border-accent/60 pl-4 leading-7 text-muted-foreground">
                  {note.body[locale]}
                </p>
              </details>
            )}
            {article && (
              <Link
                href={`/writing/${article.slug}`}
                hrefLang="en"
                className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:underline"
              >
                {article.label[locale]}
              </Link>
            )}
            {links.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-x-6">
                {links.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4"
                    aria-label={`${title} · ${label[locale]}`}
                  >
                    {label[locale]}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
