import { marked } from 'marked'
import { InstallSnippet } from './install-snippet'

marked.use({ gfm: true, breaks: false })

/** Strip a leading H1 line so it doesn't duplicate the page title. */
function stripLeadingH1(md: string): string {
  return md.replace(/^#[^#][^\n]*\n?/, '').trimStart()
}

async function renderHtml(md: string): Promise<string> {
  return marked.parse(md)
}

export async function MarkdownContent({ content }: { content: string }) {
  const cleaned = stripLeadingH1(content)
  const MARKER = '<!-- install-snippet -->'

  if (cleaned.includes(MARKER)) {
    const [before, after] = cleaned.split(MARKER)
    const [beforeHtml, afterHtml] = await Promise.all([
      renderHtml(before.trimEnd()),
      renderHtml(after.trimStart()),
    ])
    return (
      <>
        <div className="prose" dangerouslySetInnerHTML={{ __html: beforeHtml }} />
        <div className="my-4">
          <InstallSnippet />
        </div>
        <div className="prose" dangerouslySetInnerHTML={{ __html: afterHtml }} />
      </>
    )
  }

  const html = await renderHtml(cleaned)
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
}
