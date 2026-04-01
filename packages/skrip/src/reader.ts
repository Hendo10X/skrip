import { promises as fs } from 'fs'
import path from 'path'
import { parseFrontmatter } from './parser.js'
import type { ContentItem, Collection, CollectionMeta } from './types.js'

function resolveContentDir(contentDir?: string): string {
  return contentDir ?? path.join(process.cwd(), 'content')
}

/**
 * List all collections (subdirectories containing .md files) in the content directory.
 */
export async function getCollections(contentDir?: string): Promise<CollectionMeta[]> {
  const dir = resolveContentDir(contentDir)
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true })
    const metas = await Promise.all(
      entries
        .filter((e) => e.isDirectory())
        .map(async (d) => {
          const files = await fs.readdir(path.join(dir, d.name))
          return { name: d.name, count: files.filter((f) => f.endsWith('.md')).length }
        }),
    )
    return metas.filter((m) => m.count > 0)
  } catch {
    return []
  }
}

/**
 * Get all items in a collection, sorted alphabetically by slug.
 */
export async function getCollection(name: string, contentDir?: string): Promise<Collection | null> {
  const dir = resolveContentDir(contentDir)
  const collectionDir = path.join(dir, name)
  try {
    const files = (await fs.readdir(collectionDir)).filter((f) => f.endsWith('.md')).sort()
    const items = await Promise.all(
      files.map(async (file): Promise<ContentItem> => {
        const slug = file.replace(/\.md$/, '')
        const raw = await fs.readFile(path.join(collectionDir, file), 'utf-8')
        const { data, content } = parseFrontmatter(raw)
        return { slug, collection: name, data, content, raw }
      }),
    )
    return { name, count: items.length, items }
  } catch {
    return null
  }
}

/**
 * Get a single content item by collection name and slug.
 */
export async function getItem(
  collection: string,
  slug: string,
  contentDir?: string,
): Promise<ContentItem | null> {
  const dir = resolveContentDir(contentDir)
  const filePath = path.join(dir, collection, `${slug}.md`)
  try {
    const raw = await fs.readFile(filePath, 'utf-8')
    const { data, content } = parseFrontmatter(raw)
    return { slug, collection, data, content, raw }
  } catch {
    return null
  }
}
