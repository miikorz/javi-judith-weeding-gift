# AGENTS.md

## Project

An interactive wedding gift for Javi and Judith. Build a personal, responsive web experience with a parallax feel, designed to be shared as a GitHub Pages project site.

## Scope

- Keep the experience focused on the couple and the gift. Use only supplied personal details, photos, and messages; do not invent memories.
- Implement features in small steps and follow the latest user decisions. Do not build unrequested sections or interactions.
- Treat desktop and mobile as first-class layouts. Keep navigation, text, and controls usable with a keyboard and touch.

## Design and motion

- Read `.agents/skills/design-taste-frontend/SKILL.md` before designing or changing the experience. Use its references and tools where relevant to this personal gift.
- Read `.agents/skills/design-parallax-scroll/SKILL.md` as the primary reference for parallax and scroll interactions. Use `.agents/skills/scroll-experience/SKILL.md` for additional examples when useful. Apply both alongside Taste Skill, following the user’s direction and accessible motion.
- Use parallax to support the story with layered imagery and restrained motion. Avoid scroll hijacking and keep essential content readable without animation.
- Respect `prefers-reduced-motion` and provide meaningful image alternatives. Keep motion smooth on mobile.
- Use real photos and personal content when supplied. Clearly mark temporary assets during development.

## GitHub Pages

- The site must work as a static project site at `/javi-judith-weeding-gift/`.
- Use relative asset URLs or configure the build base path for the repository name. Avoid dependencies on a server runtime.
- Keep generated files and local dependencies out of version control unless the chosen deployment approach requires them.

## Working agreement

- Inspect the existing project before choosing or changing the stack. Prefer simple static HTML, CSS, and JavaScript when no framework is needed.
- Keep code and documentation concise. Write repository instructions and code comments in English; use the language requested for the gift itself.
- Do not commit, push, or publish without an explicit request.
- When validation is requested, check the built site under the repository base path and review desktop, mobile, and reduced-motion behavior.
