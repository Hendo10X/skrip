import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCollection } from '@/lib/content'

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M5.5 3.5L9 7L5.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const collection = await getCollection(name)
  if (!collection) notFound()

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
          <span>{name}</span>
        </div>

        <h1 className="heading-xl mt-3">{name}</h1>
        <p className="body-muted mt-1">
          {collection.count} {collection.count === 1 ? 'item' : 'items'}
        </p>

        <div className="mt-8">
          {collection.items.map((item) => {
            const title = item.data.title as string | undefined
            const date = item.data.date as string | undefined
            const description = item.data.description as string | undefined
            const tags = item.data.tags as string[] | undefined

            return (
              <Link
                key={item.slug}
                href={`/collections/${name}/${item.slug}`}
                className="item-row"
              >
                <div className="flex-1 min-w-0">
                  <p className="item-title">{title ?? item.slug}</p>
                  {description && (
                    <p className="body-muted mt-1 text-[14px] line-clamp-2">{description}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 mt-1.5">
                    {date && <span className="meta-tag">{String(date)}</span>}
                    {tags?.slice(0, 3).map((t) => (
                      <span key={t} className="meta-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <span className="arrow-icon"><ChevronRight /></span>
              </Link>
            )
          })}
          <div className="border-b border-border" />
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-[12px] font-mono" style={{ color: 'var(--muted-foreground)' }}>
            GET /api/collections/{name}
          </p>
        </div>
      </section>
    </main>
  )
}
