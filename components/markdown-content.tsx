import { marked } from 'marked'

marked.use({ gfm: true, breaks: false })

export async function MarkdownContent({ content }: { content: string }) {
  const html = await marked.parse(content)
  return (
    <div
      className="prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
