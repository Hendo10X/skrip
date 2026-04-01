---
title: Why Markdown Wins for Content
date: 2026-01-24
author: Jordan Kim
tags: [opinion, markdown, developer-experience]
published: true
description: Markdown is the most natural format for developers to write content — and it's been under-leveraged by CMS tools for too long.
---

# Why Markdown Wins for Content

Every developer already knows how to write markdown. It's in every README, every pull request, every comment. Yet most CMS tools make you abandon it the moment you need structured content.

## The Problem with Traditional CMS

Traditional content management systems abstract content into databases and expose it through dashboards. This creates friction:

- Content is trapped behind a GUI
- No version control without extra tooling
- Deployments don't include content changes
- Local development requires a running CMS instance

## Markdown as a Data Format

Frontmatter flips the script. Your markdown file becomes both a structured document *and* a data record:

```markdown
---
title: My Product
price: 49.99
in_stock: true
category: accessories
---

Long-form description goes here...
```

The YAML block gives you typed fields. The body gives you rich text. One file, two concerns, perfectly separated.

## Version Control as Your CMS History

With file-based content, `git log` is your audit trail. Rollbacks are `git revert`. Branching lets you draft content without affecting production.

This is the developer experience that was always possible. Skrip just wires it up.
