# dev-framework

A Claude Code plugin that enforces minimal, secure software development practices through ten built-in skills and a real-time credential scanner.

## What it does

**Credential scanner** — intercepts every `Write` and `Edit` tool call and blocks the write if it detects a hardcoded secret: PEM private keys, AWS access keys, or GitHub personal access tokens. The guard fails closed, so an unexpected error blocks rather than silently allows.

**Skills** — ten opinionated checklists loaded automatically as slash commands:

| Skill | Use when |
|---|---|
| `dev-framework:development-workflow` | Starting any feature, bug fix, or change — orchestrates the other skills |
| `dev-framework:feature-planning` | Requirements are unclear or the change is non-trivial |
| `dev-framework:minimal-implementation` | Implementing or modifying a feature |
| `dev-framework:secure-implementation` | Any code that handles data, secrets, or external input |
| `dev-framework:api-security` | Creating or modifying API endpoints or backend services |
| `dev-framework:authentication-security` | Touching authentication, sessions, or user access |
| `dev-framework:code-review` | After implementing, before committing |
| `dev-framework:security-review` | After implementing security-sensitive changes |
| `dev-framework:debugging` | Investigating errors or unexpected behaviour |
| `dev-framework:karpathy-guidelines` | Any coding task — surface assumptions, keep code minimal, make surgical changes, verify goals |

The `karpathy-guidelines` skill adds four behavioral principles derived from [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876) on common LLM coding pitfalls: Think Before Coding, Simplicity First, Surgical Changes, and Goal-Driven Execution. It references complementary existing skills rather than duplicating their content.

## Usage

Install the plugin, then reference a skill by name in your prompt or invoke it with `/skill dev-framework:<name>`. The credential scanner runs automatically on every file write — no configuration needed.

## Requirements

Claude Code 2.x or later. No external dependencies.
