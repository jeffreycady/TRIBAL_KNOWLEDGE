# Architecture

How Tribal Knowledge (tk.jcady.org) is put together, as of December 25, 2026. Diagrams are Mermaid and render on GitHub. The section marked **Proposed** describes work that is not built.

## Goals

1. Work with no signal once loaded (trail, race course, remote spot).
2. Let content improve without an app release.
3. Make every claim traceable to a source.
4. Let people contribute without writing code.
5. Stay free to host and easy to maintain.

## How it's put together

- **Static site.** No server code and no database. HTML, CSS, and JavaScript served as files. The only build step is `build-site.mjs`, which copies the public files and writes the security headers.
- **Data is code.** `data/*.js` defines `OUTCOMES`, `NODES`, and `DECISION_TREES`. The app renders them directly. Any tree can route into any node or outcome, so one question can be reached from several starting points without duplication.
- **One engine.** `app.js` renders the hub, category, question, outcome, glossary, and "How it's tested" screens from the data.
- **Back.** Each tap adds a step to the browser's history (`remember` in `app.js`), so the phone's Back button goes one screen back and doesn't close the app. Nothing is stored after the app is closed.
- **Sport picker.** Visitors choose a sport on the hub. Ultra, road, and trail running are live; the other sports in `data/sports.js` are listed as coming. A tree, outcome, or glossary term with a `sports` list shows only for those sports, and one without it shows for all.
- **Contribution page.** `contribute.js` reads the same data files, so the public logic view can't drift from what the app shows.

## Data model

```
DECISION_TREES  →  root node  →  NODES (question, options)  →  node or OUTCOMES
                                       ↑                              │
                                       └──────── (any option) ────────┘
```

- Ids are the stable keys. Renaming an id breaks links from other pages.
- Each content file records the ids it defines (`PHYSICAL_IDS`, `GEAR_IDS`, `TRAIN_IDS`, `SPORT_IDS`). The contribute page uses these to point each item at its home file.

| File | What it holds |
|---|---|
| `data/physical.js` | Physical and medical content. Loads first and defines `OUTCOMES`, `NODES`, and `DECISION_TREES` |
| `data/mental.js`, `data/gear.js`, `data/training.js` | The other three categories, added to the same three objects |
| `data/sports-content.js` | Content for road and trail running |
| `data/sports.js` | The sports list and the rule for which content fits which sport |
| `data/glossary.js` | Glossary terms, marked as fact or community usage |

How content is chosen, sourced, and reviewed is in [METHODOLOGY.md](METHODOLOGY.md).

## Offline and updates

- `sw.js` precaches the app shell and the data files on install.
- The app's own files (pages, scripts, styles, content) use **network-first**. If the network doesn't answer within 3 seconds, or there is no signal, or the server answers with an error, users get the last cached copy.
- The first visit needs a signal. The home page says whether the app is saved on the phone and how to prepare for a trip (`offlineHelp` and `checkOffline` in `app.js`).
- Source links, videos, and Suggest open other sites, so they need a signal.
- Google Fonts use **cache-first**.
- `CACHE_VERSION` is bumped when shell files change, so old caches are cleared. A new content file must also be added to `SHELL_ASSETS`, or it isn't there offline.
- The install is a PWA (`manifest.json`). iPhone: Share, then Add to Home Screen. Android: install prompt or the APK (see ANDROID.md).

## Diagrams

All diagrams are Mermaid and render on GitHub.

### Components (as built)

```mermaid
flowchart LR
  subgraph Device["Phone / browser"]
    HTML["index.html, contribute.html"]
    APP["app.js (engine)"]
    CON["contribute.js"]
    DATA["data/*.js (content, sports, glossary)"]
    THEME["localStorage: 'tk-theme', 'tk-sport'"]
    SW["sw.js (service worker)"]
    CACHE[("Cache Storage")]
  end
  GH["GitHub repo (main), deployed to Cloudflare: tk.jcady.org"]
  FONTS["Google Fonts"]
  UERA["uera.jcady.org (link only)"]
  HTML --> APP --> DATA
  HTML --> CON --> DATA
  HTML --> THEME
  SW <--> CACHE
  APP -. fetch .-> SW
  SW -- "network first, 3s timeout" --> GH
  SW -- "cache first" --> FONTS
  APP -. "prerace outcomes link" .-> UERA
```

### Data model (as built)

```mermaid
classDiagram
  class Category { id; name; tone; desc; ready; intro; direct }
  class DecisionTree { id; category; title; blurb; root; sports? }
  class Node { id; text; opts[] }
  class Option { label; next }
  class Outcome { id; severity; band?; title; body; steps?; stepsTitle?; unordered?; go?; goTitle?; action; prerace?; sports?; source; moreSources?; learn?; strength?; checked? }
  class Source { title; host; url }
  Category "1" --> "*" DecisionTree
  DecisionTree --> Node : root
  Node "1" --> "*" Option
  Option --> Node : next
  Option --> Outcome : next
  Outcome --> Source
```

### Sequence: opening the app on the trail

```mermaid
sequenceDiagram
  actor U as Runner
  participant P as Page
  participant S as Service worker
  participant N as Network
  participant C as Cache
  U->>P: Open app
  P->>S: Request index.html, data/*.js
  S->>N: Fetch (3s timeout)
  alt Signal available
    N-->>S: Latest files
    S->>C: Update cache
    S-->>P: Latest files
  else No signal or slow
    S->>C: Look up
    C-->>S: Last cached copy
    S-->>P: Cached files
  end
  P-->>U: Hub, then questions, then outcome with source
```

### Screen states

```mermaid
stateDiagram-v2
  [*] --> Hub
  Hub --> Category: pick category
  Hub --> Glossary
  Glossary --> Hub: back
  Category --> Question: pick tree
  Category --> Outcome: direct outcome
  Question --> Question: answer
  Question --> Outcome: answer reaches outcome
  Outcome --> Hub: back
  Outcome --> Category: back
```

### Contribution flow (as built)

```mermaid
sequenceDiagram
  actor C as Contributor
  participant P as contribute.html
  participant G as GitHub
  actor M as Maintainer
  C->>P: Find item and id
  P-->>C: Edit-in-GitHub link
  C->>G: Fork, edit data file, open pull request
  M->>G: Review source and wording
  M->>G: Merge to main
  G-->>P: Cloudflare redeploys, users get new data on next online visit
```

## Proposed: community tips (not built)

Status: **proposal for review.** Nothing here exists in the code yet. It extends the static design above without breaking offline use.

### Goals
- Let runners and coaches add place- and race-specific knowledge (courses, conditions, aid, gear) without using GitHub.
- Keep the app readable offline, and keep visitor privacy: reading stays anonymous and local.
- Show how each tip was checked, and never present unreviewed tips as verified.

### Design
- **Tips are data, not code.** A published `tips.json` is read by the app and cached by the service worker like `data/*.js`. Offline reading is unchanged.
- **Submissions go to a small backend** (Cloudflare Worker + KV or D1), separate from the static site. The app only needs it for submit, helpful and report actions, not for reading.
- **Review before publish.** Submissions land in a queue. A maintainer approves, edits or rejects. Approval publishes to `tips.json` (via the GitHub API, same pattern as the UERA partners Worker). A "coach-reviewed" label requires a named reviewer.
- **Abuse controls:** rate limit per IP, length limits, no links in tip text unless a source field, report button, takedown by maintainer, spam trap field.
- **Privacy:** no accounts for v1. Submitter email is optional, used only to confirm, and deleted after review. State this on the submit form.
- **Hosting:** The static app stays as it is on Cloudflare. The Worker is a new Cloudflare resource (see Hosting below).

```mermaid
flowchart LR
  subgraph Device["Phone"]
    APP["App: Tips tab (read from cache)"]
    FORM["Submit form"]
  end
  subgraph Edge["Cloudflare"]
    W["Worker: validate, rate limit"]
    Q[("Queue: KV or D1")]
    ADMIN["Review page (maintainer only)"]
  end
  GH["GitHub repo: tips.json"]
  APP -- "read tips.json" --> GH
  FORM -- "POST tip" --> W --> Q
  ADMIN --> Q
  ADMIN -- "approve: commit via API" --> GH
```

```mermaid
stateDiagram-v2
  [*] --> Submitted
  Submitted --> Rejected: spam or unsafe
  Submitted --> Community: approved
  Community --> CoachReviewed: named coach verifies
  Community --> Removed: reported and confirmed
  CoachReviewed --> Removed: reported and confirmed
  Rejected --> [*]
  Removed --> [*]
```

```mermaid
classDiagram
  class Tip { id; place; race?; discipline; text; source?; status; reviewedBy?; reportedAt; updatedAt }
  class Place { id; name; region }
  class Report { tipId; reason; at }
  Tip --> Place
  Report --> Tip
```

### Open decisions
1. Whether tips are tied to a race, a place, or both for v1.
2. Who the named coach reviewers are, and what "reviewed" promises.
3. Whether submitters need any identity beyond an optional email.
4. Moderation rules for safety-critical tips (water crossings, heat, navigation): route to a maintainer, never auto-publish.
5. Whether this lives inside tk.jcady.org or as a new tab with its own Worker (recommended: same app, new tab).

## Testing

`scripts/check-content.js` checks the data:

- Every `next` resolves to a node or an outcome.
- Every outcome has a title, body, action, and a source URL.
- Every button (`go`) leads to an answer page or to the start of a topic.
- Every node is reachable from some tree.
- Every tree has a category.
- Every path through every tree renders without errors.
- Every accident case in `scripts/cases.json` can still be walked to an answer (see METHODOLOGY).

`scripts/check-offline.js` checks that every file loads with no network (run `node build-site.mjs` first).

## Hosting

**Current (since December 25, 2026):** Cloudflare Workers static assets (Worker `tk-jcady-org`), deployed from `main` by Workers Builds. `build-site.mjs` picks the public files and writes the security headers. GitHub Pages is still on as the way back.

Why it works: free, no server code to run, custom headers, pull requests are the review step, and the contribution flow already sends people to GitHub.

**Build.** `node build-site.mjs` needs no packages. It publishes only the app's own files (`docs/`, `scripts/`, and `fdroid/` stay off the site) and stops if a page links to a file that isn't published. The site then stays on its last good version. Only `main` is deployed. The content check below is **not** part of the build, so run it before merging.

**Undo a change.** Revert the commit on `main` and bump `CACHE_VERSION`. The site is rebuilt from the earlier files, and phones pick them up on the next visit with signal. This repository is the only copy that matters, because the site stores nothing.

**Android.** `docs/ANDROID.md` covers the app package. `.github/workflows/fdroid.yml` can sign it and publish an F-Droid repository, as set out in `docs/FDROID.md`. Not set up yet: the signing keys, storage, and app package it needs don't exist, and it has never run.

**If we add features that need a server** (reviewer queue, submission form, analytics, Android app-link verification with custom headers), the options are:

| Option | Fits | Notes |
|---|---|---|
| Static files only (now) | Static content and GitHub-based contributions | Android `assetlinks.json` goes in `.well-known/`, which the build publishes. Simplest. |
| Add Worker code | A small backend beside the static files | Same Worker and address. |
| Worker code + D1 | A moderated submission queue, reviewer accounts, analytics | Adds a database to maintain. Only needed when the GitHub flow isn't enough. |

**Recommendation:** stay on static files for now, since it matches the GitHub-only contribution decision and costs nothing. Add Worker code when we need a submission queue.

## Security notes

- Nothing the user types is stored or sent. The app is read-only for visitors. The light or dark choice and the chosen sport stay on the device.
- The contribute page only links to GitHub. It doesn't collect data itself.
- Content comes from the repo. Anyone can propose a change, but nothing merges without review.
- No third-party scripts. Fonts come from Google Fonts (cached by the service worker).

## Known gaps

- The content check runs by hand, not on each push.
- No independent medical review yet; it is planned. See the limits in [METHODOLOGY.md](METHODOLOGY.md).
