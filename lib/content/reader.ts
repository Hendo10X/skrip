import { promises as fs } from 'fs'
import path from 'path'
import { parseFrontmatter } from './parser'
import type { ContentItem, Collection, CollectionMeta } from './types'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export async function getCollections(): Promise<CollectionMeta[]> {
  try {
    const entries = await fs.readdir(CONTENT_DIR, { withFileTypes: true })
    const dirs = entries.filter((e) => e.isDirectory())
    const metas = await Promise.all(
      dirs.map(async (dir) => {
        const files = await fs.readdir(path.join(CONTENT_DIR, dir.name))
        return { name: dir.name, count: files.filter((f) => f.endsWith('.md')).length }
      }),
    )
    return metas.filter((m) => m.count > 0)
  } catch {
    return []
  }
}

export async function getCollection(name: string): Promise<Collection | null> {
  const dir = path.join(CONTENT_DIR, name)
  try {
    const files = await fs.readdir(dir)
    const mdFiles = files.filter((f) => f.endsWith('.md')).sort()
    const items = await Promise.all(
      mdFiles.map(async (file): Promise<ContentItem> => {
        const slug = file.replace(/\.md$/, '')
        const raw = await fs.readFile(path.join(dir, file), 'utf-8')
        const { data, content } = parseFrontmatter(raw)
        return { slug, collection: name, data, content, raw }
      }),
    )
    return { name, count: items.length, items }
  } catch {
    return null
  }
}

export async function getItem(collection: string, slug: string): Promise<ContentItem | null> {
  const filePath = path.join(CONTENT_DIR, collection, `${slug}.md`)
  try {
    const raw = await fs.readFile(filePath, 'utf-8')
    const { data, content } = parseFrontmatter(raw)
    return { slug, collection, data, content, raw }
  } catch {
    return null
  }
}
