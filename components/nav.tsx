import Link from 'next/link'
import { getCollections } from '@/lib/content'
import { cn } from '@/lib/utils'

export async function Nav({ activeCollection }: { activeCollection?: string }) {
  const collections = await getCollections()

  return (
    <aside className="w-52 shrink-0 flex flex-col border-r border-border bg-sidebar h-full">
      <div className="px-4 py-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-foreground">
            skrip
          </span>
          <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            cms
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-3">
        <div className="px-3 mb-1">
          <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground px-2 py-1">
            Collections
          </p>
          <div className="flex flex-col gap-0.5">
            {collections.map((col) => (
              <Link
                key={col.name}
                href={`/collections/${col.name}`}
                className={cn(
                  'flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors',
                  activeCollection === col.name
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50',
                )}
              >
                <span className="font-mono">{col.name}</span>
                <span
                  className={cn(
                    'text-[10px] tabular-nums',
                    activeCollection === col.name
                      ? 'text-muted-foreground'
                      : 'text-muted-foreground/60',
                  )}
                >
                  {col.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="px-4 py-3 border-t border-border">
        <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground mb-1.5">
          API
        </p>
        <code className="text-[10px] font-mono text-muted-foreground break-all">
          /api/collections
        </code>
      </div>
    </aside>
  )
}
