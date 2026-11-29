# Before / After Code Example

This folder shows a concrete before-and-after refactoring of a SaaS billing summary card using [`anti-ai-slop-ui`](../skills/anti-ai-slop-ui/SKILL.md).

## Files

- [`billing-card-before.tsx`](./billing-card-before.tsx) — typical AI-generated output with stacked bordered cards, mismatched corner radii, competing solid buttons, proportional numbers, and loud divider lines.
- [`billing-card-after.tsx`](./billing-card-after.tsx) — refactored with `anti-ai-slop-ui` rules applied.

## Rules Demonstrated

| Rule | Before | After |
| :--- | :--- | :--- |
| `no-nested-cards` | Bordered + shadowed plan card nested inside another bordered card | Single `28px` outer card with a borderless tinted inset panel |
| `concentric-radius` | Both outer card and inner box use `rounded-xl` (`12px`), pinching the corners | Outer `rounded-[28px]` with `p-2` (`8px`) inset wrapper → inner `rounded-[20px]` (`28 - 8 = 20`) |
| `space-not-lines` | `border-b` divider under every metric row + `border` on every tile | Grouped in one soft surface with `gap-3` (`12px`) whitespace |
| `one-primary` | Three solid accent-filled buttons competing in the same footer | One primary accent button (`Upgrade plan`), secondary tinted & muted text actions |
| `tabular-numbers` & `hero-number` | Equal-sized proportional digits across all metrics | Single `32px` hero KPI (`tabular-nums`) with baseline-aligned unit and quiet supporting figures |
| `soft-shadow` | Harsh `shadow-md` + dark `border` stacked together | Layered low-opacity ambient shadow with a subtle `1px` ring |

## Try It in Your Agent

```bash
npx skills add CarGod/ai-ui-design-skills
```

Then ask Claude Code, Cursor, or Codex:

> *"Refactor `examples/billing-card-before.tsx` using `anti-ai-slop-ui`, then run `ui-polish-audit` on the result."*

Explore all 71 interactive Before/After rules at [layq.dev](https://layq.dev/?utm_source=github&utm_medium=example&utm_campaign=ai-ui-design-skills).
