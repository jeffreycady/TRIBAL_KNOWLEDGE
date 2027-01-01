# Methodology

How Tribal Knowledge decides what goes in, how it is sourced, and what it does not do.

## Purpose

Tribal Knowledge helps someone work out a likely cause of a problem during or around endurance sports, what to do now, and when to get help. It is a sourced guide, not a diagnosis tool and not a substitute for a clinician or an emergency service.

## How the decision trees work

- A **tree** starts with a plain-language question, such as "Where do you feel it?" or "Is this happening now?"
- Each **question** offers choices that lead to the next question or to an **outcome**.
- An **outcome** gives a title, what is likely going on, what to do now, a source, and, where useful, step-by-step instructions and links.
- **Severity** shows the urgency of the outcome:
  - `high`: get emergency help now.
  - `mid`: see a clinician or a sports medicine professional soon.
  - `low`: self-care, with a clear line for when to escalate.
- Any symptom that could be an emergency routes to an emergency or clinician outcome. Confusion, fainting, chest pain, and trouble breathing are never handled as self-care.

## Evidence standard

Sources are ranked in this order. Higher levels win when they disagree.

1. Consensus statements, position stands, and systematic reviews from recognized bodies (for example ACSM, ISSN, IOC, and the NPS Ten Essentials).
2. Primary studies published in peer-reviewed journals. A claim that rests on one study says so.
3. Official land-manager or agency guidance for rules that apply to a specific place (for example, a park's requirement to carry out waste).
4. Manufacturer guidance for product steps (for example, filter backflushing).

Not accepted as a primary source: forum posts, video channels, unsourced blog posts, and AI-generated summaries. These may point to a primary source, but the outcome must cite the primary source.

Rules that every outcome follows:

- The maintainer has read the source. Abstract-only reads are noted in the commit message.
- The source link is the page itself, not a summary.
- If a source is old or a rule may have changed, the outcome says so and tells the reader to check with the land manager or clinician.
- Numbers (fluid rates, carbohydrate per hour, boil times) come from a named source. Where sources disagree, the outcome gives the range and names both.

## Scope limits

- No diagnosis. Outcomes describe what a symptom is commonly associated with, and when to get help.
- No medication doses or drug advice. Outcomes point to a pharmacist, clinician, or the product label.
- No calorie targets or body-weight numbers for anyone who has described restricting food or purging.
- Mental health pages keep the 988 line (US) and an emergency instruction.
- Chemical water-treatment dosing is not included until it is sourced from a page the maintainer has read.

## Sport tagging

- Medical and mental outcomes apply to all sports unless tagged otherwise.
- Backcountry-only content is tagged to backcountry sports, for example mountain biking, hiking, and trail running.
- Sanitation (bathroom, waste, and water) applies to all outdoor sports.
- The Ten Essentials apply to non-race backcountry travel. They are not shown for ultra races, which are run with aid stations and a race-specific kit list.
- A sport filter hides whole trees and direct outcomes. An option inside a tree cannot be hidden, so sport-specific options go in their own tree.

## Review and maintenance

- Sources are rechecked at least once a year, and when a commit changes a source.
- Park and land-manager rules change. Those outcomes say to confirm with the park.
- Contributions go through GitHub pull requests (see CONTRIBUTING.md). Every change cites a source.
- `scripts/check-content.js` runs before each commit. It walks every path through every tree, fails if a link is broken or an outcome has no source or cannot be reached, and prints the counts.

## Tested on real accidents

The question behind the test: with only what people knew at that moment, would the app have led them to the right step in time? The app shows a short version of this under "How it's tested" (`renderTested` in `app.js`).

### Picking reports

- Published reports of real events: medical case reports, rescue and park reports, accident reports from clubs, race reports, and news.
- New reports are looked for where the app is new or weak, so the set isn't a fair sample of all accidents.
- A report is used once. Names, home towns, and exact ages are left out, also from titles and web addresses. If an address holds a name, the case gives the publisher's front page and says so.

### Walking a case

1. Write down only what the people there could see, feel, or know at the time (`knew`). Leave out the diagnosis and the outcome.
2. A reader who didn't write the pages starts at the topic list with only those facts, and picks the answers that fit best, as a tired and worried person would.
3. The page at the end, with its buttons, is judged against the full report:
   - `helped`: it leads to the right step in time.
   - `partly`: the right direction, but something important is missing, or comes too late.
   - `missed`: the wrong page, or a vague one.
   - `not-app`: nothing an app says could have changed it.
4. The reader also looks for lines that could delay help or make that person worse, and for lines that contradict each other. These are fixed first.
5. When a case isn't helped, the page is reworked or the branch is added, with sources. Then the earlier cases are walked again.

### Known cases and sealed cases

- **Known cases** are in `scripts/cases.json`, with the path and two verdicts: `before` (the version of December 27, 2026, for the first cases, or the live version when the case was added) and `now` (the last walk). `missing` names a branch that isn't built yet. `scripts/check-content.js` fails if a path stops working.
- **Sealed cases** are kept out of this repository, and out of sight of whoever writes the pages, because pages do better on cases that they were written from. A separate keeper walks them and gives back counts, unsafe lines, and general gaps, without the case.
- When a page is reworked because of a sealed case, that case is taken out of the set, and the keeper adds a new report that the writers haven't seen. So the set changes over time, and its results on two dates can't be compared exactly.

### Results

Sealed cases:

| Date | Version | Cases | Helped | Partly | Missed |
|---|---|---|---|---|---|
| Dec 27, 2026 | before this work | 10 | 0 | 7 | 3 |
| Dec 27, 2026 | batch 1 | 15 | 4 | 7 | 4 |
| Dec 27, 2026 | batch 2 | 15 | 6 | 7 | 2 |
| Dec 27, 2026 | batch 3 | 20 | 9 | 9 | 2 |
| Jan 1, 2027 | tk-v53 | 20 | 12 | 6 | 2 |

On January 1 the same reader also scored batch 3 again on the same 20 cases: helped 10, partly 8, missed 2. So two cases moved up, and none moved down.

Known cases on January 1, 2027 (tk-v53): 77 cases, helped 65, partly 7, missed 0, `not-app` 5.

The same walk found that the line about a race's own emergency number gave no backup, and didn't fit with "Call 911 now" above it. Since tk-v54 it says: in a race, the number on the bib first, because it reaches the medical team on the course. 911 if there is no number or no answer, and as a second person's call. For someone who isn't awake or isn't breathing normally, 911 stays first.

### What the test doesn't show

- It shows how the app does on these cases, and nothing more. It isn't medical validation, and no clinician has reviewed the content yet.
- The readers are AI agents, not medical staff, and their verdicts are judgments. Another reader can score a case differently.
- On January 1, one reader walked and judged the sealed cases alone, and knew which version was newer. Small differences mean little.
- A reader at a desk isn't a tired, cold, or scared person with a phone. Nobody has been followed in real use.

After each new test, update the numbers here and in `TEST_RESULTS` in `app.js`, misses included.

## Known limits (as of this version)

- No independent medical review yet. Medical review is planned.
- Glossary definitions have not had an independent accuracy review.
- Some step-by-step instructions come from manufacturer or park pages. Where a page did not give a specific step (for example, syringe size or filter replacement timing), the outcome says so rather than guessing.
- Some pages use abstracts, not full texts, while a full-text review is pending. These are marked in the outcome's source as needing full-text checks.
