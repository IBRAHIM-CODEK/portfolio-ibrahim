# Layout restructure: design

## Intent
Improve the page structure without changing tone, type, colour or motion vocabulary.

## Problems with the previous layout
- Hero left a large dead zone and never said what Ibrahim does.
- Skills came before projects; a portfolio should lead with work.
- Skills sat in a 3-column grid with five groups, leaving an empty cell.
- Project category floated far right, unaligned with the title.
- No footer; the page just stopped.

## Approaches considered
1. **Editorial index (chosen):** numbered sections, work first, stack as a spec sheet, a closing colophon. Reuses the existing 12-column grid and hairline rules.
2. Two-column split hero with an about paragraph. Needs new copy that doesn't exist yet.
3. Horizontal-scroll project gallery. Fights the minimal tone and needs imagery the site has none of.

## Structure
- **Hero:** full viewport. Headline centred; a spec strip at the bottom (role, stack summary, "Selected Work" scroll cue) above a hairline rule.
- **01 Work:** numbered project index (01 to 03), with number, title and category on one 12-column grid. The accordion stays; the open panel aligns with the title column.
- **02 Stack:** one row per group: small label left, skills in larger type right, rules between rows.
- **03 Contact:** "Send an Email", then the visible address on the left and the social links on the right.
- **Footer:** copyright and a back-to-top link under a rule.
- Nav becomes Work / Stack / Contact. Section labels are now real h2 headings.

## Motion
Same vocabulary as before. New: the spec strip draws its rule and settles after the headline, stack rows reveal per row, and the footer rule draws. Items that rest at 60% opacity fade to their own resting opacity.
