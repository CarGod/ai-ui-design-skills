---
name: ai-chat-ui-patterns
description: Design and implement high-craft AI chat interfaces, agentic workflows, prompt composers, inline citations, inline diffs, and human-in-the-loop approval cards. Use whenever building AI assistants, copilots, chat drawers, or tool-executing agent UIs.
---

# AI Chat & Agent UI Patterns

Apply these 6 patterns whenever building conversational AI, copilot drawers, or agentic workflows in React, Tailwind, or CSS.

---

## 1. `suggested-prompts` — Context-aware starter prompts
- **Avoid:** An empty chat panel with only a generic `"How can I help?"` heading that forces users to invent a question from scratch.
- **Implement:**
  - When the thread is empty, display **3–4 starter prompts** generated from what the user is currently viewing.
  - Arrange as clickable buttons in a **2-column grid** with `8px` (`gap-2`) spacing.
  - Give each button a soft tinted background, `14px` corners (`rounded-[14px]`), a `15px` icon inside a small contrasting tile, and `13px` (`text-[13px]`) label text.
  - Clicking a prompt fills the composer (or sends directly when unambiguous). Stagger entrance in `40ms` steps.

## 2. `prompt-composer` — Unified, auto-growing prompt box
- **Avoid:** A single-line `<input>` showing only a sliver of a long prompt, with attach, model/mode picker, and Send scattered outside it.
- **Implement:**
  - Build the composer as **one unified container** with a subtle tinted fill and `24px` corners (`rounded-3xl`).
  - Place a `<textarea>` (`14px` font size, `22px` line height) inside that auto-grows from **2 lines up to 5 lines** before scrolling.
  - Place a single bottom action row **inside** the same surface containing: attach button, mode/model chip on the left, and a circular `36px` (`size-9`) primary accent Send button on the right (disabled while input is empty).
  - Bind `Enter` to send and `Shift+Enter` for a newline (respecting IME composition).

## 3. `context-chips` — Removable attachment & context pills
- **Avoid:** Pasting long file paths, URLs, or quoted passages directly into the prompt textarea where they bury the user's actual question.
- **Implement:**
  - Render every attached file, image, or quoted snippet as a removable chip in a wrapping row **above** the textarea inside the composer surface, spaced `6px` (`gap-1.5`) apart.
  - Style each chip as a pill (`rounded-full`) on the base surface colour with a `22px` soft-accent icon disc, a `13px` label truncated with `text-overflow: ellipsis`, and an explicit remove (`×`) button.
  - Animate chips in with spring easing (`cubic-bezier(0.34, 1.56, 0.64, 1)`) and shrink smoothly over `160ms` when removed before closing the row gap.

## 4. `citations` — Inline numbered source pills + hover/tap card
- **Avoid:** Dumping a block of raw URLs at the bottom of an AI response that readers cannot map back to individual claims.
- **Implement:**
  - Place an **`18px` pill** (`rounded-full`, subtle surface tint, `12px` `tabular-nums` index) immediately after the specific sentence or claim it supports.
  - On hover, keyboard focus, or tap, invert the pill to high-contrast ink (dark fill, light digit) and reveal a compact source popover (`20px` corners) within `240ms` showing the **page title** and muted **site + section** — never raw URLs.

## 5. `inline-diff` — Single-text tracked changes with Accept / Reject
- **Avoid:** Showing the original text and suggested rewrite in two separate boxes that force the reader to compare word-by-word manually.
- **Implement:**
  - Render a single unified passage with inline change marks:
    - **Removed words:** soft danger tint background, danger-coloured strike-through, muted text, `6px` corners.
    - **Added words:** soft success tint background, `1.5px` success-coloured underline, `6px` corners.
  - Display the total change count beside `Reject` and a primary `Accept` button.
  - Once decided, resolve immediately to clean plain text with a brief soft-accent highlight fade.

## 6. `approval-step` — Explicit human-in-the-loop approval card
- **Avoid:** Asking `"Should I go ahead?"` inside a chat paragraph and waiting for the user to type `"yes"` — too easy to miss what will actually happen.
- **Implement:**
  - Before any action that **spends money, deletes data, mutates production state, or cannot be undone**, pause execution and render a dedicated **Approval Card**:
    - Elevated card surface (`24px` corners, medium shadow).
    - Header with a `36px` warning-tinted icon tile and a title explicitly naming the **action and item count**.
    - Prominent total (`24px`, weight `600`, `tabular-nums`) when cost/quantity applies.
    - Inner tinted list (`rounded-2xl`) enumerating every affected item and its amount/impact.
    - Footer actions: `Deny`, `Edit`, and a `36px`-tall primary `Approve` button.
  - **Execute nothing** until `Approve` is explicitly clicked.

---

*See the interactive Approval Card demo and all 71 design rules at [LayQ](https://layq.dev/en/spec/principles/approval-step/?utm_source=github&utm_medium=skill&utm_campaign=ai-ui-design-skills).*
