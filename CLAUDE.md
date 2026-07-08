# CLAUDE.md — PRISM BREAK

Aidan's maximalist personality site. React + Vite + GSAP + Lenis + React Three Fiber.
Concept: the page descends the electromagnetic spectrum — white-light hero at the top → infrared contact section at the bottom.

## Continue where we left off
- Built 2026-07-02/03. All copy lives in `src/data/content.js`; unresolved spots are marked `REPLACE ME`.
- Still needed from Aidan: Torrey Studio real copy + URL, professional portfolio URL, GitHub repos to feature, updated resume, headshot decision, PI/lab name credit.
- Full context: memory files `aidan-two-site-project.md` and `r3f-uniforms-gotcha.md` in `~/.claude/projects/-Users-amg/memory/`.

## Gotchas
- R3F: mutate `material.uniforms` via ref inside `useFrame`; the `uniforms` prop only sets initial values.

## Rules
- Companion site to the professional portfolio at `~/portfolio` — keep tone maximalist here, buttoned-up there.
- Never publish Aidan's phone number.
- When done working: commit and push to `main` on github.com/AidanGallagher23/prism-break, or push a `claude/<description>` branch if the change is unfinished. Update this file's status first.
