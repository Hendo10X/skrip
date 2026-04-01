import Link from 'next/link'
import { getCollections } from '@/lib/content'

export default async function Home() {
  const collections = await getCollections()
  const total = collections.reduce((n, c) => n + c.count, 0)

  return (
    <main className="min-h-screen bg-surface">
      {/* Logo */}
      <header className="center-col pt-10 pb-6">
        <Link href="/" className="logo-mark">
          <span className="dot" />
          <span className="logo-text">Skrip</span>
        </Link>
      </header>

      <section className="center-col py-10">
        {/* Hero headline */}
        <h1 className="heading-xl">
          write your story.
          <br />
          curated with markdown.
        </h1>

        <p className="body-muted mt-5 max-w-[420px]">
          Skrip is a lightweight headless CMS that uses plain markdown files as
          structured content. Drop files in a folder, get a clean JSON API back.
          No database, no dashboard.
        </p>

        {/* Key features */}
        <div className="mt-12">
          <h2 className="heading-lg mb-5">Key features</h2>
          {[
            'File-based content — no database',
            'Frontmatter as your schema',
            'Zero-config JSON API',
            'Works with any framework',
            'Version-controlled by default',
          ].map((f) => (
            <div key={f} className="feature-row">
              <span>{f}</span>
            </div>
          ))}
        </div>

        {/* Collections */}
        <div className="mt-14">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="heading-lg">Collections</h2>
            <span className="body-muted text-sm">
              {total} {total === 1 ? 'item' : 'items'}
            </span>
          </div>

          {collections.map((col) => (
            <Link
              key={col.name}
              href={`/collections/${col.name}`}
              className="collection-card group"
            >
              <div>
                <p className="font-sans text-[16px] font-medium">{col.name}</p>
                <p className="body-muted text-[13px] mt-0.5">
                  {col.count} {col.count === 1 ? 'item' : 'items'}
                </p>
              </div>
              <span className="arrow-icon" aria-hidden>→</span>
            </Link>
          ))}
        </div>

        {/* API reference footer */}
        <div className="mt-14 pt-8 border-t border-border">
          <p className="section-label mb-4">API</p>
          <div className="flex flex-col gap-2">
            {[
              'GET /api/collections',
              'GET /api/collections/:name',
              'GET /api/collections/:name/:slug',
            ].map((ep) => (
              <p key={ep} className="text-[13px] font-mono" style={{ color: 'var(--muted-foreground)' }}>
                {ep}
              </p>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
