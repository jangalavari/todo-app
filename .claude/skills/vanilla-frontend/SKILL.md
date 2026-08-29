---
name: vanilla-frontend
description: Coding conventions for this plain HTML/CSS/JS app — no build step, no dependencies, localStorage persistence, token-based theming. Use when editing index.html, style.css or script.js, adding or restyling UI, changing how tasks are stored or rendered, or before reporting a frontend change as done.
---

# Vanilla frontend conventions

Rules for the **Tasks** to-do app: three files at the project root, no build step,
no package manager, no framework, no backend.

## Stack boundary

Plain HTML5, CSS3 and vanilla JavaScript only. Do not add React, Vue, jQuery,
Bootstrap, Tailwind, a bundler, or any dependency unless explicitly asked for.
There is nothing to install or compile — `index.html` opens straight in a browser,
or serve the folder with `python3 -m http.server 5500`.

Keep the three concerns in their own files: no inline `style=` attributes, no
inline `onclick=` handlers. The flat root layout (`index.html`, `style.css`,
`script.js`) is deliberate — don't introduce `pages/`, `css/` or `js/` folders
unless the app genuinely outgrows one file per concern.

## JavaScript

`script.js` is one module-free script divided by comment banners: **storage**,
**actions**, **rendering**, **events**. Add new code to the section it belongs to
rather than appending to the end.

A task is `{ id: string, text: string, completed: boolean }`.

- **State flows one way.** An action mutates the `tasks` array, then calls
  `saveTasks()` and `render()`. Never patch the DOM directly to reflect a change —
  re-render from the array so the list, counter, meter and empty state can't drift
  apart.
- **Task text goes in via `textContent`, never `innerHTML`.** Text like
  `<img onerror=...>` must display literally, not parse as markup. `innerHTML` is
  reserved for the hardcoded SVG icon constants, which contain no user input.
- **Storage is wrapped in `try/catch` in both directions.** Reading must survive a
  corrupted or hand-edited `todo.tasks` value (validate with `isValidTask` and fall
  back to `[]`); writing must survive full or blocked storage in private mode —
  the app keeps working for the session and only persistence is lost.
- **Do not rename `STORAGE_KEY` (`todo.tasks`)** — existing users' data lives under
  that key and a rename silently orphans it.
- **Delegate list events.** One `click` listener on the `<ul>` resolves targets with
  `closest()`, so rows added later work and a click landing on the icon inside a
  button still hits the button. Don't attach per-row listeners in `render()`.
- Prefer `getElementById`, `addEventListener`, `classList` and `dataset`. Cache
  element lookups in the consts at the top; avoid new globals.

## CSS

- **Style through the tokens in `:root`** — colours, radii and shadows. Don't
  hardcode a hex value in a rule.
- **Every token added to the light palette needs a dark counterpart** in the
  `@media (prefers-color-scheme: dark)` block. A token defined in only one block
  breaks that theme. The app must never render as a flat white page.
- Keep the `@media (prefers-reduced-motion: reduce)` block covering any new
  transition or animation.
- Layout must hold down to mobile widths.

## Accessibility

Interactive elements keep their `:focus-visible` ring — don't remove an outline
without replacing it. Icon-only controls need an `aria-label` plus `.sr-only`
text. Form inputs need a label or `aria-label`. Decorative SVGs get
`aria-hidden="true"`.

## Before reporting a change as done

- Page loads with no console errors.
- Add, toggle and delete all work, and survive a reload.
- Counter, meter and percentage agree with the visible list.
- Empty state shows when the list is empty and hides otherwise.
- Layout holds on mobile widths, in both light and dark schemes.
- Keyboard: tab reaches every control and the focus ring is visible.
