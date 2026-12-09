import type { Register } from 'claude-code'

const PATTERNS: { name: string; re: RegExp }[] = [
  { name: 'Private key',              re: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'AWS access key',           re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub PAT (classic)',     re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
  { name: 'GitHub fine-grained PAT', re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
]

function findCredential(text: unknown): string | undefined {
  if (typeof text !== 'string' || text.length === 0) return undefined
  for (const { name, re } of PATTERNS) {
    if (re.test(text)) return name
  }
  return undefined
}

const makeDeny = (name: string): { deny: string } => ({
  deny: `dev-framework: potential credential detected (${name}). Remove it before writing to disk.`,
})

export const register: Register = on => {
  on('tool.call', { tool: 'Write' }, ($, e, next) => {
    const hit = findCredential((e as Record<string, unknown>).content)
    return hit !== undefined ? makeDeny(hit) : next(e)
  }).catch(($, e, next) =>
    next.called ? next(e) : { deny: 'dev-framework: credential guard encountered an error.' },
  )

  on('tool.call', { tool: 'Edit' }, ($, e, next) => {
    const hit = findCredential((e as Record<string, unknown>).new_string)
    return hit !== undefined ? makeDeny(hit) : next(e)
  }).catch(($, e, next) =>
    next.called ? next(e) : { deny: 'dev-framework: credential guard encountered an error.' },
  )
}
