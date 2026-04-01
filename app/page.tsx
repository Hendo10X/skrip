import Link from 'next/link'
import { getCollections } from '@/lib/content'
import { InstallSnippet } from '@/components/install-snippet'

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M5.5 3.5L9 7L5.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default async function Home() {
  const collections = await getCollections()
  const total = collections.reduce((n, c) => n + c.count, 0)

  return (
    <main className="min-h-screen bg-surface">
      <header className="center-col pt-6 pb-4">
        <Link href="/" className="logo-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Skrip.svg" alt="Skrip" width={58} height={23} />
        </Link>
      </header>

      <section className="center-col pt-4 pb-16">
        <h1 className="heading-xl">
          write your story.
          <br />
          curated with markdown.
        </h1>

        <p className="body-muted mt-4 max-w-[420px]">
          Skrip is a lightweight headless CMS that uses plain markdown files as
          structured content. Drop files in a folder, get a clean JSON API back.
          No database, no dashboard.
        </p>

        <div className="mt-10">
          <h2 className="heading-lg mb-4">Key features</h2>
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

        <div className="mt-12">
          <div className="flex items-baseline justify-between mb-4">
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
              <span className="arrow-icon"><ChevronRight /></span>
            </Link>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="section-label mb-3">Install</p>
          <InstallSnippet />
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="section-label mb-3">API</p>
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
