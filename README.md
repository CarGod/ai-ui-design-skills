# ai-ui-design-skills

**Stop AI coding agents from shipping generic "AI-slop" UI.**

Drop-in [Agent Skills](https://agentskills.io) for **Claude Code**, **Cursor**, **Codex**, and **Antigravity**. They encode concrete, pixel-exact rules for spacing, radius math, typography hierarchy, AI chat interfaces, and pre-ship UI audits — working out of the box in any React, Tailwind, or CSS codebase.

Zero token library lock-in. Zero runtime dependencies. Pure Markdown skills.

## Quick Install

Install all 3 skills in one command with the `skills` CLI (auto-detects Claude Code, Cursor, Codex, and Antigravity):

```bash
npx skills add CarGod/ai-ui-design-skills
```

Or install an individual skill:

```bash
npx skills add CarGod/ai-ui-design-skills --skill anti-ai-slop-ui
npx skills add CarGod/ai-ui-design-skills --skill ai-chat-ui-patterns
npx skills add CarGod/ai-ui-design-skills --skill ui-polish-audit
```

---

## What It Fixes (Before / After)

### 1. No Cards Inside Cards (`anti-ai-slop-ui`)
<img src="assets/no-nested-cards-demo.gif" width="520" alt="Animated before and after demo of avoiding nested bordered cards" />

[Try the live interactive demo →](https://layq.dev/en/spec/principles/no-nested-cards/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills)

### 2. Concentric Corners (`anti-ai-slop-ui`)
<img src="assets/concentric-radius-demo.gif" width="520" alt="Animated before and after demo of concentric border-radius math" />

[Try the live interactive demo →](https://layq.dev/en/spec/principles/concentric-radius/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills)

### 3. Approval Card for AI Actions (`ai-chat-ui-patterns`)
![Approval step before and after](assets/before-after-approval-step.png)
[Try the live interactive demo →](https://layq.dev/en/spec/principles/approval-step/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills)

> **Want to see the code diff?** Compare [`examples/billing-card-before.tsx`](examples/billing-card-before.tsx) vs [`examples/billing-card-after.tsx`](examples/billing-card-after.tsx) ([full breakdown](examples/README.md)) to see 6 rules applied to a real React + Tailwind component.

---

## Included Skills

| Skill | Focus | Rules Covered | File |
| :--- | :--- | :--- | :--- |
| **`anti-ai-slop-ui`** | Layout, spacing, typography hierarchy, colour restraint, elevation | 14 core rules (`no-nested-cards`, `space-not-lines`, `concentric-radius`, `card-padding`, `row-gap`, `line-height`, `group-by-distance`, `one-primary`, `three-sizes`, `hero-number`, `muted-support`, `tabular-numbers`, `one-accent`, `soft-shadow`) | [`skills/anti-ai-slop-ui/SKILL.md`](skills/anti-ai-slop-ui/SKILL.md) |
| **`ai-chat-ui-patterns`** | AI chat, copilots, agentic UX, human-in-the-loop | 6 AI interface rules (`suggested-prompts`, `prompt-composer`, `context-chips`, `citations`, `inline-diff`, `approval-step`) | [`skills/ai-chat-ui-patterns/SKILL.md`](skills/ai-chat-ui-patterns/SKILL.md) |
| **`ui-polish-audit`** | Read-only pre-ship UI review (`Critical` / `Should Fix` / `Polish`) | 9 state, accessibility & craft checks (`empty-next-step`, `inline-validation`, `readable-disabled`, `status-with-mark`, `text-on-tint`, `target-size`, `line-clamp`, `baseline-align`, `optical-centre`) | [`skills/ui-polish-audit/SKILL.md`](skills/ui-polish-audit/SKILL.md) |

---

## Manual Install (Without `npx`)

If you prefer copying the skill folders manually into your project or home directory:

```bash
git clone https://github.com/CarGod/ai-ui-design-skills.git /tmp/ai-ui-design-skills

# Claude Code (project-level)
mkdir -p .claude/skills && cp -R /tmp/ai-ui-design-skills/skills/* .claude/skills/

# Cursor (project-level)
mkdir -p .cursor/skills && cp -R /tmp/ai-ui-design-skills/skills/* .cursor/skills/

# Antigravity / Codex / Universal (.agents)
mkdir -p .agents/skills && cp -R /tmp/ai-ui-design-skills/skills/* .agents/skills/

rm -rf /tmp/ai-ui-design-skills
```

To install globally across all repositories, copy `skills/*` into `~/.claude/skills/`, `~/.cursor/skills/`, or `~/.agents/skills/` instead.

Once installed, your agent automatically picks up the relevant skill when building components, designing AI interfaces, or reviewing UI changes — or you can invoke them explicitly (e.g., *"Run `ui-polish-audit` on `src/components/BillingCard.tsx`"*).

---

## Go Further with LayQ

This repository open-sources 29 core rules as standalone text skills under MIT. [LayQ](https://layq.dev/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills) gives you the full interactive specification, component registry, and token system:

| Capability | `ai-ui-design-skills` (This Repo) | LayQ (`layq.dev`) |
| :--- | :--- | :--- |
| **Design Rules** | 29 text rules across 3 Skills | **71 interactive Before/After design rules** with live playable demos |
| **React Components** | — | **220 React UI components** (99 Free / 121 Pro) |
| **Full-Page Blocks** | — | **58 full-page blocks** (35 Free / 23 Pro) |
| **Colour Systems** | — | **18 light & dark colour systems** (3 Free) |
| **Motion Personalities** | — | **9 motion personalities** (2 Free) |
| **Blueprint Spec Generator** | — | **Blueprint spec generator** (Free tier included · Pro $9/mo · Ultra $19/mo) |

- Explore all 71 interactive principles & live demos: [layq.dev](https://layq.dev/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills)
- Try the Approval Card spec: [layq.dev/en/spec/principles/approval-step](https://layq.dev/en/spec/principles/approval-step/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills)
- Plans & pricing: [layq.dev/en/pricing](https://layq.dev/en/pricing/?utm_source=github&utm_medium=readme&utm_campaign=ai-ui-design-skills)

---

## License

[MIT](LICENSE) © 2026 LayQ / Luffy
