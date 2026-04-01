---
title: Collections
section: Getting Started
order: 2
description: How to structure, name, and populate collections in Skrip.
---

# Collections

A collection is just a directory inside `content/`. No registration, no config — if the directory has `.md` files, it's a collection.

## Directory Structure

```
content/
  blog/              ← collection: "blog"
    hello-world.md   ← slug: "hello-world"
    second-post.md   ← slug: "second-post"
  docs/              ← collection: "docs"
    introduction.md
    api-reference.md
  products/          ← collection: "products"
    desk-lamp.md
```

## Slugs

The slug is the filename without the `.md` extension. Use lowercase kebab-case for best results: `my-post-title.md` becomes slug `my-post-title`.

Slugs must be unique within a collection. Subdirectories are not supported — all items must live directly in the collection folder.

## Frontmatter Fields

There are no reserved field names. Define whatever structure your content needs:

```yaml
---
title: My Post
date: 2026-01-15
author: Jane Smith
tags: [tech, web]
published: true
reading_time: 5
---
```

Skrip will parse all of these and return them in the `data` object. Type coercion is automatic: `true`/`false` become booleans, numbers become numbers, `[a, b]` becomes an array.

## The Content Body

Everything after the closing `---` is the content body, returned as the `content` string. It's raw markdown — what you do with it is up to your frontend.
