# Skrip

Lightweight headless CMS powered by markdown. Write content as plain `.md` files, get structured data and a JSON API automatically. No database, no dashboard.

## Stack

- **Next.js 16** — app router, server components
- **Tailwind CSS v4** — styling
- **skriplet** — markdown content engine ([npm](https://npmjs.com/package/skriplet))

## Content

Content lives in `content/` as markdown files with YAML frontmatter:

```
content/
  blog/          → /api/collections/blog
  docs/          → /api/collections/docs
  examples/      → /api/collections/examples
```

Each directory is a collection. Each `.md` file is an item. The filename is the slug.

## API

```
GET /api/collections
GET /api/collections/:name
GET /api/collections/:name/:slug
```

## Development

```bash
bun install
bun dev
```

## Package

The content engine is published separately as [`skriplet`](https://npmjs.com/package/skriplet):

```bash
bun add skriplet
```
