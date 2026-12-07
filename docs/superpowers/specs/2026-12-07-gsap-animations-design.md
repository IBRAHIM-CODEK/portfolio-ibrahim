# GSAP animations: design

## Intent
Add polished GSAP motion to the portfolio that matches its personality: a minimalist, typography-led editorial layout (off-white #F4F4F2, near-black #1C1C1A, Inter, oversized tracking-tight type, hairline rules, no imagery). Motion should read like type being set on a page: precise, confident, quiet.

## Goals
- A memorable first impression in the hero.
- Scroll reveals that reinforce the editorial grid (rules draw, lines rise from masks).
- Smoother project accordion than the current max-height CSS hack.

## Non-goals / anti-goals
- No bouncy, glowing, parallax-heavy or cursor-follower effects. Nothing that competes with the type.
- No smooth-scroll hijacking library.
- Content must never stay hidden if motion is reduced.

## Approaches considered
1. **GSAP + ScrollTrigger + SplitText with masked reveals (chosen).** Matches the editorial look, small footprint, all plugins free since GSAP 3.13.
2. CSS-only scroll-driven animations. Lighter, but weaker sequencing and patchy browser support.
3. GSAP plus Lenis smooth scrolling and heavy parallax. More "award site", but fights the minimalist tone and native scroll feel.

## Design
- **Intro:** header slides down; hero headline splits into lines that rise out of masks with a stagger (expo.out); the two black icon discs spin and scale in as their line lands.
- **Hero on scroll:** headline drifts up and fades slightly as it leaves (scrubbed).
- **Header:** hides on scroll down, returns on scroll up.
- **Section labels and big headings:** masked rise on enter.
- **Skills:** per column, the hairline rule draws left to right, then the label and list items stagger in.
- **Projects:** each row's rule draws, title rises from its mask, category fades in. Accordion open/close animates height with GSAP and staggers the contents in.
- **Contact:** "Send an Email" rises, social links stagger in.
- **Hero icons:** on hover the icon turns a quarter-turn.
- **Accessibility:** everything runs inside gsap.matchMedia; prefers-reduced-motion shows content with no motion. Accordion gets aria-expanded and inert when closed.
