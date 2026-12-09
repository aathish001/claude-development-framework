import { test, expect } from 'claude-code/testing'

// Safe test fixtures: structurally valid credential patterns with intentionally
// invalid / example values (AWS example key from their own documentation, etc.)
const FIXTURES = {
  privateKey: [
    '-----BEGIN RSA PRIVATE KEY-----',
    'MIIBOgIBAAJBAKj34GkxFhD90vcNLYLInFEX6Ppy1tPf9Cnzj4p4WGeKLs1Pt8Qu',
    '-----END RSA PRIVATE KEY-----',
  ].join('\n'),

  ecKey: '-----BEGIN EC PRIVATE KEY-----\nMHQCAQEEIBkg4LVXK4oBjPMi\n-----END EC PRIVATE KEY-----',

  awsKey: 'AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE',

  githubPat: 'GITHUB_TOKEN=ghp_16C7e42F292c6912E7710c838347Ae178B4a',

  githubFine: 'token: github_pat_11ABCDEF01234567890123_abcdefghijklmnopqrstuvwxyz01234567890AB',

  safe: 'export const API_BASE = "https://api.example.com/v1"',
}

// ── Write: deny cases ────────────────────────────────────────────────────────

test('blocks Write containing an RSA private key', async $ => {
  const r = await $.tool.call({ tool: 'Write', file_path: 'out.ts', content: FIXTURES.privateKey })
  expect('deny' in r).toBe(true)
})

test('blocks Write containing an EC private key', async $ => {
  const r = await $.tool.call({ tool: 'Write', file_path: 'out.ts', content: FIXTURES.ecKey })
  expect('deny' in r).toBe(true)
})

test('blocks Write containing an AWS access key', async $ => {
  const r = await $.tool.call({ tool: 'Write', file_path: 'out.ts', content: FIXTURES.awsKey })
  expect('deny' in r).toBe(true)
})

test('blocks Write containing a GitHub PAT (classic)', async $ => {
  const r = await $.tool.call({ tool: 'Write', file_path: 'out.ts', content: FIXTURES.githubPat })
  expect('deny' in r).toBe(true)
})

test('blocks Write containing a GitHub fine-grained PAT', async $ => {
  const r = await $.tool.call({ tool: 'Write', file_path: 'out.ts', content: FIXTURES.githubFine })
  expect('deny' in r).toBe(true)
})

// ── Write: allow case ────────────────────────────────────────────────────────

test('allows Write with safe content', async ($, on) => {
  on('tool.call', { tool: 'Write' }, () => ({ result: '', text: '', ref: 0 }))
  const r = await $.tool.call({ tool: 'Write', file_path: 'out.ts', content: FIXTURES.safe })
  expect('deny' in r).toBe(false)
})

// ── Edit: deny cases ─────────────────────────────────────────────────────────

test('blocks Edit whose new_string contains an RSA private key', async $ => {
  const r = await $.tool.call({
    tool: 'Edit',
    file_path: 'out.ts',
    old_string: 'const key = ""',
    new_string: `const key = "${FIXTURES.privateKey}"`,
  })
  expect('deny' in r).toBe(true)
})

test('blocks Edit whose new_string contains an AWS access key', async $ => {
  const r = await $.tool.call({
    tool: 'Edit',
    file_path: 'out.ts',
    old_string: 'const id = ""',
    new_string: FIXTURES.awsKey,
  })
  expect('deny' in r).toBe(true)
})

// ── Edit: allow case ─────────────────────────────────────────────────────────

test('allows Edit with safe new_string', async ($, on) => {
  on('tool.call', { tool: 'Edit' }, () => ({ result: '', text: '', ref: 0 }))
  const r = await $.tool.call({
    tool: 'Edit',
    file_path: 'out.ts',
    old_string: 'x = 1',
    new_string: 'x = 2',
  })
  expect('deny' in r).toBe(false)
})
