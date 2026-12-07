# Hero redesign: design

## Intent
Make the hero memorable while keeping the site's tone: monochrome, typographic, editorial, calm motion.

## Approaches considered
1. **Poster hero (chosen):** short statement up top, spec strip, and the name set edge to edge as a wordmark at the bottom. Pure type, no new visual language.
2. Live/interactive hero (cursor-reactive type, canvas). Fights the quiet tone.
3. Two-column hero with an about paragraph and portrait. Needs a photo and copy that don't exist.

## Design
- **Statement:** "Full-stack engineer building clean interfaces [layout disc] and reliable backends [database disc] that feel fast." Set at about 3.8vw, so it supports the name rather than competing with it. Icon discs are now sized in em, so they scale with the text.
- **Rotating word:** the last word cycles fast, intuitive, effortless. Each word rises out of a mask on a 2.2s hold. All words share one grid cell, so the line never reflows. Screen readers hear only "fast."
- **Spec strip:** unchanged role, stack and scroll cue.
- **Name wordmark:** "Ibrahim Muhammad" is now the page h1. It's measured and scaled to run exactly edge to edge, refitted on resize and after fonts load. It's one line on desktop and two lines on mobile. During the intro the letters rise one by one. On scroll it sinks slightly slower than the page.
- **Reduced motion:** everything is static; the first word shows.

## Revision: frontend-first positioning
Backend and database skills are foundational only and shouldn't invite questioning, so they stay listed but muted.
- Statement is now "I build clean interfaces [layout disc] that feel [lightning disc] fast." with a desktop-only break after the first disc.
- Spec strip reads "Frontend Development" and "React, Next.js, Tailwind CSS, JavaScript".
- Stack section: Frontend, Languages, and Tools stay large. Backend and Database & ORM (SQL moved here) sit under a small "Also familiar with" caption in small, 50%-opacity type.
- Project categories name the interface (Dashboard UI, Admin UI, Editorial UI); UI bullets come first and backend detail stays inside the panels.

## Revision: type pairing
- Inter stays the human voice: statement, rotating word, project titles, prose.
- Bitcount Prop Single is the machine voice: logo, nav, section labels, project numbers and categories, hero strip, stack labels, social links, footer, and the name wordmark (uppercase, since the lowercase pixel "m" reads as "rn").
- Bitcount as the global font was considered and rejected: pixel letterforms hurt long-form readability and would change the site's calm tone.

## Revision: Bitcount as the global typeface (2026-12-08)
Decided by the site owner, replacing the Inter + Bitcount pairing above. Inter is removed.
- The reference look (solid stepped pixel strokes) is Bitcount Prop Single at body sizes, where its dots merge. It is the default font everywhere.
- At display sizes the single-grid lowercase "m" splits into "rn" ("Forrn Factor", "Ernail"), and no axis fixes it. Bitcount Prop Double, the finer-grid cut, draws it correctly, so the hero statement, project titles and "Send an Email" use it (`.font-display`, regular weight).
- The name wordmark stays Prop Single in uppercase.
- Tight tracking was loosened (`--tracking-tight: 0`, ultra-tight to -0.01em) because pixel letterforms collide under Inter-tuned spacing.

## Revision: serif + grotesk pairing (2026-12-08)
The site owner rejected Bitcount, both as an accent and as the global font. This revision replaces both Bitcount revisions above, and follows the owner's reference: a high-contrast italic serif line sitting above a clean grotesk line, with small sentence-case labels.
- Inter is the default font again: name, nav, labels, project titles, prose, "Send an Email". Tracking goes back to Inter-tuned values (ultra-tight is -0.04em).
- Instrument Serif Italic (`.font-serif-italic`, set 1.12em larger to match Inter's x-height) is used only for emotive phrases. These are "I build clean interfaces" in the hero and a new "Let's work together." line above "Send an Email".
- Size the serif through a wrapper element. Its em scaling would override a Tailwind text size placed on the same element.
- Small labels are now sentence case at 13–14px: nav, section labels, strip, footer and socials. The all-caps, wide-tracked micro labels are gone.
- There are no hover italics; the owner doesn't want them.
