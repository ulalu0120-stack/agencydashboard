# ULAMAX — Agency Dashboard

Phase-1 agency overview dashboard for ULAMAX. Single-page workspace for agency owners managing UGC campaigns across multiple brand clients.

Implemented from `Agency Dashboard.html` in the original Claude Design bundle (a single static HTML file converted to React components).

## Stack

- **Vite** (build / dev server)
- **React 19**
- **Custom CSS** — inline `<style>` from the original mockup, extracted to `src/styles/dashboard.css`. No Tailwind, no UI libraries.
- **Inter Tight** + **Inter** + **JetBrains Mono** (Google Fonts)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview production build
```

## Structure

```
src/
├── main.jsx                       # entry — mounts App + imports global CSS
├── App.jsx                        # composes the page
├── data.js                        # mock data (clients, campaigns, attention items, pipeline)
├── styles/
│   └── dashboard.css              # extracted inline CSS (oklch palette, teal accent)
└── components/
    ├── Icon.jsx                   # SVG icon primitive
    ├── Sidebar.jsx                # left rail nav
    ├── Topbar.jsx                 # crumb + search + new-campaign CTA
    ├── OverviewCard.jsx           # top hero card with 5 KPIs
    ├── ClientCards.jsx            # 4 client workspace cards + stage legend
    ├── CampaignsList.jsx          # active campaigns table-list (6 rows)
    ├── AttentionPanel.jsx         # right-rail prioritized to-do list (6 items)
    └── Pipeline.jsx               # 7-column production / QC kanban
```

## Modules

1. **Overview card** — hero greeting + 5-KPI strip (active clients, campaigns, videos in production, needs approval, delayed)
2. **Client workspaces** — 4 client cards with mini stats, 6-stage progress bar, status pills
3. **Active campaigns** — table-list with platform tags, client swatch, stage bar, slots, due date
4. **Attention needed** — prioritized to-do list (overdue, script review, creator invite, client approval, QC revision, deliverables ready)
5. **Production / QC tracker** — 7-column kanban (Assigned → Filming → Uploaded → QC review → Revision → Approved → Delivered)

## Design tokens (see `src/styles/dashboard.css`)

- **Background:** `oklch(0.985 0.004 85)` — warm off-white
- **Accent:** `oklch(0.55 0.13 195)` — teal
- **Status:** warn (amber), ok (sage), danger (rose)
- **Soft shadows + hairline borders** (no heavy elevation)
- **Type:** Inter Tight (display), Inter (UI), JetBrains Mono (numbers/IDs)
