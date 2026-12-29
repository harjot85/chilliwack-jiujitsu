# Chilliwack Jiu-Jitsu — Claude Code Instructions

## Project Overview

Marketing website for Chilliwack Jiu-Jitsu (CJJ), a Brazilian Jiu-Jitsu gym in
Chilliwack, BC. Cloned from the Zen MMA site and re-skinned; same structure and
components, CJJ branding. Mostly static. No database. Owner edits class schedule
via Decap CMS (no code).
Primary goals: Lighthouse SEO 100, Performance 95+, strong trial booking conversion.

## Tech Stack

- Astro (static output)
- Tailwind CSS v4
- TypeScript (content schemas only)
- Decap CMS (schedule editing at /admin)
- Deployment: Netlify

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run astro check` — TypeScript check

## File Structure

src/
components/ — reusable Astro components
layouts/ — Layout.astro, Head.astro
pages/ — one file per route
content/ — schedule.json (owner-editable via Decap)
styles/ — global.css, design-tokens.css
public/
images/ — optimized WebP images
fonts/ — self-hosted Fontsource files

## Coding Rules

- Mobile-first always. Test at 375px before desktop.
- Use semantic HTML5: header, main, section, article, footer, nav.
- Images MUST have: width, height, alt text, loading="lazy" (hero uses loading="eager").
- No inline styles. Tailwind utilities or CSS custom properties only.
- Self-host fonts via Fontsource. Never use Google Fonts CDN links.
- Output complete files — no truncation, no placeholder comments like "// add logic here".

## SEO Rules (apply to every page)

- Unique <title> per page — include "Chilliwack" and service keyword.
- <meta name="description"> 150–160 chars on every page.
- LocalBusiness JSON-LD schema lives in Head.astro.
- Canonical URL on every page.
- Open Graph + Twitter Card tags on every page.

## Design System

Source of truth is `src/styles/design-tokens.css` — edit tokens, not hardcoded hex.

- Font display: Oswald (self-hosted via Fontsource)
- Font body/UI: Work Sans (self-hosted via Fontsource)
- Brand accent (green): #007f5f; text/hover on dark: #009a73; text on green: #ffffff; on-paper/deep: #04724d
- Background dark (ink): #0a0a0a
- Text light (cream): #f4f1ea
- Buttons: zero border-radius (sharp corners always)
- Form inputs: 2px solid border, zero border-radius, tall padding (20px)

## After Every Change

Run: `npm run astro check && npm run build`
Fix any TypeScript or build errors before considering the task done.

## Work Log

Keep `D:\Projects\ZenMMA\chilliwack-work-log.md` up to date. It lives outside
this repo on purpose — never commit it.

- After finishing work the owner would care about, add a row at the top of
  "Work done": date, what we did, why. Skip internal chores.
- Write for the owner: plain English, no code terms, no secrets.
- Keep "Waiting on owner" current: add open questions, remove answered ones.

## Deployment

- This is hosted on Github and is deployed on Netlify.

## Do Not

- Use React, Vue, or any JS framework — Astro components only.
- Add npm packages without asking first.
- Modify schedule.json manually — that file is owner-managed via Decap CMS.
- Use Google Fonts CDN.

## Design Reference

The design is inherited from the Zen MMA build (same components/layout). The live
source of truth is the code itself: `src/styles/design-tokens.css` for colors,
spacing and fonts; the components in `src/components/`. CJJ differs from Zen only
in brand color (green, not gold) and content. Do not reintroduce red/Bebas Neue —
that was a stale earlier mockup, never the shipped design.
