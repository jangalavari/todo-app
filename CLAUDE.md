# CLAUDE.md

Project instructions for the **Tasks** to-do app.

## What this project is

A single-page to-do list built with **plain HTML5, CSS3 and vanilla JavaScript**.
No build step, no package manager, no framework, no backend, no database.
Tasks live only in the browser's `localStorage`, under the key `todo.tasks`.

> This directory is **not** the bus-ticket-booking project. That one lives in
> `~/Downloads/bus-booking` (Spring Boot + MySQL) and its spec is
> `~/Downloads/bus_ticket_booking_claude_implementation.md`. Do not mix the two.

## Files

| File | Role |
| --- | --- |
| `index.html` | The whole markup: header, add-task form, progress meter, task list, empty state |
| `style.css` | All styling. Design tokens in `:root`, dark theme via `prefers-color-scheme` |
| `script.js` | All behaviour: state array, `localStorage` persistence, render, events |
| `.claude/skills/vanilla-frontend/SKILL.md` | The coding conventions for this app |
| `claude.md` | Older generic frontend checklist. Stale — describes a multi-page login/register app that does not exist here. Ignore it |
| `.claude/settings.json` | Permission allow/deny list (still carries Maven/MySQL entries from the bus project) |

The three source files sit at the project root; there is no `pages/`, `css/`,
`js/` or `assets/` folder.

## Running it

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 5500
```

Then visit `http://localhost:5500`. There is nothing to build, install or compile.

## Conventions

Read `.claude/skills/vanilla-frontend/SKILL.md` before editing `index.html`,
`style.css` or `script.js`. It covers the stack boundary, the state-and-render
flow, the `textContent`/`innerHTML` rule, storage error handling, CSS token
theming, accessibility, and the checklist to run before calling a change done.

Two rules that apply even to a one-line edit:

- Never put task text into `innerHTML` — use `textContent`.
- Never rename `STORAGE_KEY` (`todo.tasks`) — it would orphan existing data.
