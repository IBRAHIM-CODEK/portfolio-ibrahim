# Easter eggs — design (short)

## Intent
Small hidden details that only someone looking for them notices, so the reaction is "oh wow, that's nice". There are two audiences: visitors such as recruiters, who explore by hovering and clicking, and developers, who open DevTools.

## Goals / non-goals / anti-goals
- **Goals:** five quiet eggs, each removable on its own. Each one respects `prefers-reduced-motion`.
- **Non-goals:** sound, custom cursors, page-source comments. Next.js doesn't reliably keep those comments.
- **Anti-goals:** anything that shifts layout, competes with the main animations, blocks interaction, or shows itself without being sought.

## Approaches
1. **Visitor-only hover and click surprises.** This misses developers.
2. **Developer-only console and keyboard eggs.** Most recruiters would never see these.
3. **Both, kept small (chosen by the owner).** Three on-page eggs plus two developer eggs, sharing one tiny client component.

## The eggs
1. **Name ripple:** pointer movement over the name lifts the nearest letters slightly, and they settle back. It reuses the intro's SplitText chars, works on fine pointers only, and only after the intro finishes.
2. **Secret word:** clicking the rotating hero word advances it. The third click shows a hidden fourth word, "handmade.", in Instrument Serif Italic. Then normal rotation resumes. The word stays reachable without changing the reading order.
3. **Tab title:** when the page is hidden, the title becomes "Still here when you're ready ✦", and it is restored on return.
4. **Console greeting:** a styled note logged once, with a hint toward the Konami code.
5. **Hidden grid:** the Konami code or the `G` key toggles a fixed, pointer-events-none overlay. It shows the 12-column grid with the page's max width and gutters, plus 8px baseline lines. Keys are ignored while the user is typing in a field or holding a modifier.

## Left to the builder
Exact easing and lift distance, the console styling, and the overlay tint (ink at low opacity).

## Revision: console greeting removed (2026-12-08)
The owner removed egg 4. The grid overlay stays, but nothing points to it any more, so it is fully hidden.
