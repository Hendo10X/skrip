import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getItem } from '@/lib/content'
import { MarkdownContent } from '@/components/markdown-content'

export default async function ItemPage({
  params,
}: {
  params: Promise<{ name: string; slug: string }>
}) {
  const { name, slug } = await params
  const item = await getItem(name, slug)
  if (!item) notFound()

  const title = item.data.title as string | undefined
  const pinnedKeys = ['date', 'author', 'section', 'price', 'category']
  const pinnedMeta = Object.entries(item.data).filter(([k]) => pinnedKeys.includes(k))

  return (
    <main className="min-h-screen bg-surface">
      <header className="center-col pt-6 pb-4">
        <Link href="/" className="logo-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Skrip.svg" alt="Skrip" width={58} height={23} />
        </Link>
      </header>

      <section className="center-col pt-4 pb-16">
        <div className="breadcrumb">
          <Link href="/" className="crumb-link">collections</Link>
          <span className="crumb-sep">/</span>
          <Link href={`/collections/${name}`} className="crumb-link">{name}</Link>
          <span className="crumb-sep">/</span>
          <span className="font-mono text-[12px]">{slug}</span>
        </div>

        <h1 className="heading-xl mt-3">{title ?? slug}</h1>

        {pinnedMeta.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2">
            {pinnedMeta.map(([k, v]) => (
              <span key={k} className="meta-tag">
                {k}: {String(v)}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-border">
          <MarkdownContent content={item.content} />
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <p className="section-label mb-3">Frontmatter</p>
          <pre className="code-block">{JSON.stringify(item.data, null, 2)}</pre>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="section-label mb-2">API endpoint</p>
          <p className="text-[12px] font-mono" style={{ color: 'var(--muted-foreground)' }}>
            GET /api/collections/{name}/{slug}
          </p>
        </div>
      </section>
    </main>
  )
}
