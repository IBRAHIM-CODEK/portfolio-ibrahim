# Easter Eggs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add five hidden easter eggs (name ripple, secret hero word, tab title, console greeting, grid overlay) without affecting the visible site.

**Architecture:** A new client component, `EasterEggs`, owns the page-wide eggs: tab title, console note, and the keyboard-toggled grid overlay. The two on-page eggs live inside the existing `useGSAP` full-motion branch in `page.tsx`. The rotating word moves from a repeating timeline to a self-scheduling `show(index)` function, so clicks can drive it.

**Tech Stack:** Next.js 16.2 App Router, React 19, GSAP 3.15 (SplitText, useGSAP), Tailwind v4 tokens from `globals.css`.

**Spec:** `docs/superpowers/specs/2026-12-08-easter-eggs-design.md`

## Global Constraints
- No layout shift, no blocked interaction, and nothing visible unless the visitor seeks it out.
- `prefers-reduced-motion: reduce`: no ripple and no animated word swaps (use the existing `REDUCED_MOTION` / `FULL_MOTION` from `src/lib/gsap.ts`).
- Use only the design tokens (`text-label`, `bg-ink/…`, `page-shell`, 4px spacing steps). No arbitrary values.
- Copy, verbatim: secret word `handmade.`; tab title `Still here when you're ready ✦`.
- The project has no unit-test runner. Each task's check is a Playwright script at `C:/Users/Sultan/AppData/Local/Temp/claude/s/905948246943/scratchpad/pw/eggs.js`, run against `npx next start -p 3143` after `npx next build`. It uses the cached Chromium at `C:/Users/Sultan/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe`. Every run also asserts there are no page errors or console errors.

## Review Focus
1. **Rapid clicks on the rotating word mid-transition:** exactly one word ends up in view. This is covered in Task 2.
2. **Ctrl/Cmd+G or Shift+G:** the browser's find-next keeps working, and the grid does not toggle. This is covered in Task 1.
3. **Touch devices (coarse pointer):** there is no ripple listener at all. This is covered in Task 3.
4. **Reduced motion:** hovering the name does not move the letters, and clicking the word does not swap it. This is covered in Tasks 2 and 3.
5. **Screen readers:** the secret word is `aria-hidden` like the other non-first words, so the statement still reads "…feel fast." This is covered in Task 2.

---

### Task 1: EasterEggs component (tab title, console greeting, grid overlay)

**Files:**
- Create: `src/components/EasterEggs.tsx`
- Modify: `src/app/page.tsx`. Render `<EasterEggs />` right after `<Header />`.
- Test: `scratchpad/pw/eggs.js` (section "task1")

**Interfaces:**
- Produces: `export const EasterEggs: () => JSX.Element | null`. The overlay root carries `data-grid-overlay`.

- [ ] **Step 1: Write the check.**
  - Hide the page by redefining `document.visibilityState` as `'hidden'` and dispatching `visibilitychange`. Expect `document.title === "Still here when you're ready ✦"`.
  - Set the state back to `'visible'` and dispatch again. Expect the original title.
  - A captured console `log` message should contain `Konami`.
  - `keyboard.press('g')`: `[data-grid-overlay]` count is 1. Press it again: count 0.
  - `keyboard.press('Control+g')` and `Shift+G`: count stays 0.
  - Sequence `ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a`: count is 1. `Escape`: count 0.
  - The overlay has computed `pointer-events: none`.
- [ ] **Step 2: Run** `node eggs.js <chrome> task1`. Expect FAIL on the title assertion.
- [ ] **Step 3: Implement `EasterEggs`.**
  - One `useEffect`.
  - Console note: log once, guarded by a module-level flag so the dev StrictMode re-run doesn't print it twice. Use `%c` styles: name in Inter 500, one line about the build, and the hint `try the Konami code ↑↑↓↓←→←→BA (or press G)`.
  - Tab title: a `visibilitychange` handler that saves `document.title` on hide and restores it on show.
  - Keys: a `keydown` handler.
    - Ignore events with `ctrl`, `meta`, `alt` or `shift` held, or a target that is an input, textarea, select or contentEditable.
    - `g` toggles the grid, `Escape` closes it, and a rolling 10-key buffer matched against the Konami sequence toggles it.
  - Overlay, when open:
    - `fixed inset-0 z-50 pointer-events-none`, and `aria-hidden`.
    - Inside, a `page-shell h-full grid grid-cols-12 gap-x-6` with 12 `bg-ink/5` columns.
    - The root background is `repeating-linear-gradient(to bottom, transparent 0 7px, rgb(28 28 26 / 0.06) 7px 8px)`, which draws the 8px baseline.
    - A `text-label font-medium` tag at bottom-left reads `12 columns · 24px gutter · 8px baseline`.
  - Remove all listeners on cleanup.
- [ ] **Step 4: Run** the build, then `node eggs.js <chrome> task1`. Expect PASS, `errors []`.
- [ ] **Step 5: Commit** with the message `Add tab title, console greeting and hidden grid easter eggs`.

### Task 2: Clickable rotating word with a secret fourth word

**Files:**
- Modify: `src/app/page.tsx`. This covers `HERO_WORDS` and `Rotator` (around lines 310–330), plus the rotation block in the `FULL_MOTION` branch (around lines 452–470).
- Test: `scratchpad/pw/eggs.js` (section "task2")

**Interfaces:**
- Produces: `Rotator` takes `onClick?: () => void`. The secret word span carries `data-word data-secret`.

- [ ] **Step 1: Write the check.**
  - Wait 4s after load. Click `[data-rotator]` three times, 1.2s apart.
  - After 1s, the only `[data-word]` whose rect lies inside the rotator's rect is the one with text `handmade.`, and it has the `font-serif-italic` class.
  - Six rapid clicks 50ms apart, then wait 1.5s: exactly one word lies inside the rect.
  - After 6s with no clicks, the visible word is one of `fast.`, `intuitive.`, `effortless.`.
  - Every `[data-word]` except the first has `aria-hidden="true"`.
  - In a context with `reducedMotion: 'reduce'`: after three clicks, the visible word is still `fast.`.
- [ ] **Step 2: Run** `node eggs.js <chrome> task2`. Expect FAIL, because the word never becomes `handmade.`.
- [ ] **Step 3: Implement.**
  - Markup:
    - Render a fourth span after the `HERO_WORDS` spans, using `SECRET_WORD = "handmade."`, `aria-hidden`, `invisible` and `font-serif-italic`.
    - Put `onClick` on the rotator span.
    - The rotator keeps `inline-grid`, so its width becomes the widest word. Check that this doesn't change the hero wrap at 1440 or 390px.
  - Replace the repeating timeline with closure state `current = 0, clicks = 0, timer`:
    - `show(i)` tweens the current word to `yPercent: -110` and the word at `i` from `yPercent: 110` to 0, with `duration: 0.9`, `ease: "expo.inOut"` and `overwrite: true`.
    - Before tweening, `show(i)` sets every other word to `yPercent: 110`. Then it sets `current = i`.
    - `schedule(hold)` kills the old `timer` and sets `timer = gsap.delayedCall(hold, () => { show(nextRegular()); schedule(3.1); })`.
    - `nextRegular()` returns `(current + 1) % HERO_WORDS.length`, or 0 when `current` is the secret word.
    - Start with `schedule(3)`.
  - Click handler, stored in a ref that the full-motion branch assigns:
    - `clicks++`.
    - If `clicks % 3 === 0`, show the secret word and `schedule(4)`. Otherwise show `nextRegular()` and `schedule(3.1)`.
  - In the reduced-motion branch the ref stays a no-op.
  - Kill `timer` in the matchMedia cleanup.
- [ ] **Step 4: Run** the build, then `node eggs.js <chrome> task2`. Expect PASS, `errors []`.
- [ ] **Step 5: Commit** with the message `Make the hero word clickable with a hidden fourth word`.

### Task 3: Name ripple on hover

**Files:**
- Modify: `src/app/page.tsx`, in the name SplitText block of the `FULL_MOTION` branch (around lines 378–395).
- Test: `scratchpad/pw/eggs.js` (section "task3")

**Interfaces:**
- Consumes: `self.chars` from the existing name `SplitText.create` call.

- [ ] **Step 1: Write the check.**
  - In a 1440×900 viewport, wait 4.5s for the intro. Move the mouse to the centre of `[data-hero-name]`, then wait 0.6s.
  - At least one char has a non-identity computed `transform`, and the char nearest the pointer is lifted the most.
  - The `h1` has computed `overflow: visible`.
  - Move the mouse to (10, 450) and wait 1.2s. Every char's transform is `none` or translates by 0.
  - Reduced-motion context: hovering moves no char.
  - Context with `hasTouch: true, isMobile: true`: hovering moves no char.
- [ ] **Step 2: Run** `node eggs.js <chrome> task3`. Expect FAIL, with no transformed char.
- [ ] **Step 3: Implement.**
  - Give the intro tween an `onComplete`. Only when `matchMedia("(pointer: fine)")` matches:
    - Set the name's `overflow` to `visible`, so lifted letters aren't clipped.
    - Create one `gsap.quickTo(char, "yPercent", { duration: 0.6, ease: "power3.out" })` per char.
    - Add a `pointermove` listener on the name. For each char, set `lift = -14 * Math.max(0, 1 - d / 160) ** 2`, where `d` is the horizontal distance from the pointer to the char's centre in px.
    - Add a `pointerleave` listener that sends every char back to 0.
  - Remove both listeners in the matchMedia cleanup returned from the full-motion branch.
- [ ] **Step 4: Run** the build, then `node eggs.js <chrome> all`. Expect PASS for task1, task2 and task3, `errors []`. Also run `npx tsc --noEmit` and `npx eslint src` with no output.
- [ ] **Step 5: Commit** with the message `Add a cursor ripple to the name wordmark`.
