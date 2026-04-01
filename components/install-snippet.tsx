'use client'

import { useState } from 'react'

const managers = ['npm', 'pnpm', 'yarn', 'bun'] as const
type Manager = (typeof managers)[number]

const commands: Record<Manager, string> = {
  npm: 'npm install @boihendo/skrip',
  pnpm: 'pnpm add @boihendo/skrip',
  yarn: 'yarn add @boihendo/skrip',
  bun: 'bun add @boihendo/skrip',
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="4.5" y="4.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 9.5H2A1.5 1.5 0 0 1 .5 8V2A1.5 1.5 0 0 1 2 .5h6A1.5 1.5 0 0 1 9.5 2v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function InstallSnippet() {
  const [active, setActive] = useState<Manager>('npm')
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(commands[active]).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <div className="install-snippet">
      {/* Tab bar */}
      <div className="install-tabs">
        {managers.map((m) => (
          <button
            key={m}
            onClick={() => setActive(m)}
            className={`install-tab ${active === m ? 'install-tab--active' : ''}`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Command row */}
      <div className="install-cmd-row">
        <code className="install-cmd">{commands[active]}</code>
        <button
          onClick={copy}
          className={`copy-btn ${copied ? 'copy-btn--copied' : ''}`}
          aria-label="Copy install command"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
    </div>
  )
}
