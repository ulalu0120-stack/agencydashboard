/* ULAMAX Agency Dashboard — mock data */

export const NAV = [
  {
    label: "Workspace",
    items: [
      {n: "Overview", icon: "M3 3h7v9H3z M14 3h7v5h-7z M14 12h7v9h-7z M3 16h7v5H3z", active: true},
      {n: "Clients", icon: "M3 21V8l9-5 9 5v13 M9 21v-6h6v6", count: 4},
      {n: "Campaigns", icon: "M3 7h18M3 12h18M3 17h12", count: 8},
      {n: "Attention", icon: "M12 9v4 M12 17h.01 M21 12a9 9 0 11-18 0 9 9 0 0118 0z", count: 7, flag: true},
    ],
  },
  {
    label: "Production",
    items: [
      {n: "Creators", icon: "M9 7a4 4 0 100 8 4 4 0 000-8z M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2 M17 9a3 3 0 100 6 3 3 0 000-6z M21 21v-1a3 3 0 00-3-3"},
      {n: "Briefs & scripts", icon: "M3 3h18v18H3z M3 9h18"},
      {n: "Production / QC", icon: "M5 3l14 9-14 9z"},
      {n: "Deliverables", icon: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M7 10l5 5 5-5 M12 15V3"},
    ],
  },
  {
    label: "Business",
    items: [
      {n: "Insights", icon: "M3 12h4l3 8 4-16 3 8h4"},
      {n: "Payments", icon: "M2 6h20v12H2z M2 10h20"},
    ],
  },
];

/* Top-level KPIs */
export const STATS = [
  {label: "Active clients", value: "4", delta: "+1 this month", deltaKind: "up"},
  {label: "Active campaigns", value: "8", delta: "2 launching this week"},
  {label: "Videos in production", value: "23", unit: "/ 36", delta: "64% complete"},
  {label: "Needs approval", dot: "warn", value: "7", delta: "3 client · 4 internal", deltaKind: "warn"},
  {label: "Delayed", dot: "danger", value: "2", delta: "+1 vs last week", deltaKind: "warn"},
];

/* Client cards */
export const CLIENTS = [
  {
    initials: "NW",
    name: "Northwind Outdoors",
    meta: "3 active campaigns · DTC",
    color: "oklch(0.55 0.13 195)",
    pill: {label: "2 to review", kind: "warn"},
    stats: [
      {v: "12", l: "In production"},
      {v: "4", l: "In QC"},
      {v: "2", l: "Due ≤ 3d"},
    ],
    stages: [
      {pct: 8, color: "var(--ink)"},
      {pct: 12, color: "oklch(0.4 0.06 250)"},
      {pct: 18, color: "var(--accent)"},
      {pct: 30, color: "oklch(0.7 0.08 195)"},
      {pct: 14, color: "var(--warn)"},
      {pct: 18, color: "var(--ok)"},
    ],
    activity: "Last activity · 12m ago",
  },
  {
    initials: "PL",
    name: "Pelham & Lane",
    meta: "2 active campaigns · Beauty",
    color: "oklch(0.5 0.1 280)",
    pill: {label: "On track", kind: "ok"},
    stats: [
      {v: "8", l: "In production"},
      {v: "2", l: "In QC"},
      {v: "5", l: "Delivered"},
    ],
    stages: [
      {pct: 5, color: "var(--ink)"},
      {pct: 8, color: "oklch(0.4 0.06 250)"},
      {pct: 10, color: "var(--accent)"},
      {pct: 32, color: "oklch(0.7 0.08 195)"},
      {pct: 10, color: "var(--warn)"},
      {pct: 35, color: "var(--ok)"},
    ],
    activity: "Last activity · 1h ago",
  },
  {
    initials: "FF",
    name: "Fjord Fitness Co.",
    meta: "2 active campaigns · Service",
    color: "oklch(0.55 0.12 50)",
    pill: {label: "1 delayed", kind: "danger"},
    stats: [
      {v: "6", l: "In production"},
      {v: "3", l: "Awaiting creator"},
      {v: "1", l: "Overdue"},
    ],
    stages: [
      {pct: 18, color: "var(--ink)"},
      {pct: 14, color: "oklch(0.4 0.06 250)"},
      {pct: 30, color: "var(--accent)"},
      {pct: 18, color: "oklch(0.7 0.08 195)"},
      {pct: 8, color: "var(--warn)"},
      {pct: 12, color: "var(--ok)"},
    ],
    activity: "Last activity · yesterday",
  },
  {
    initials: "CG",
    name: "Cedar & Grain",
    meta: "1 active campaign · Local",
    color: "oklch(0.45 0.1 145)",
    pill: {label: "New", kind: "accent"},
    stats: [
      {v: "4", l: "In production"},
      {v: "2", l: "Briefs ready"},
      {v: "0", l: "Delivered"},
    ],
    stages: [
      {pct: 35, color: "var(--ink)"},
      {pct: 25, color: "oklch(0.4 0.06 250)"},
      {pct: 25, color: "var(--accent)"},
      {pct: 15, color: "oklch(0.7 0.08 195)"},
    ],
    activity: "Onboarded · 2 days ago",
  },
];

export const STAGE_LEGEND = [
  {label: "Brief", color: "var(--ink)"},
  {label: "Script", color: "oklch(0.4 0.06 250)"},
  {label: "Creator match", color: "var(--accent)"},
  {label: "In production", color: "oklch(0.7 0.08 195)"},
  {label: "QC / revision", color: "var(--warn)"},
  {label: "Delivered", color: "var(--ok)"},
];

/* Active campaigns list */
export const CAMPAIGNS = [
  {
    name: "Spring Trail Relaunch",
    type: "Product UGC",
    platforms: ["TIKTOK", "REELS"],
    client: "Northwind Outdoors",
    clientColor: "oklch(0.55 0.13 195)",
    stage: {bar: "warn", pct: 72, badge: {kind: "qc", label: "QC"}},
    slots: "9/12",
    due: "Tomorrow",
    dueSub: "1d left",
    late: true,
  },
  {
    name: "Bestseller Refresh — Lipsticks",
    type: "Product UGC",
    platforms: ["REELS"],
    client: "Pelham & Lane",
    clientColor: "oklch(0.5 0.1 280)",
    stage: {bar: "accent", pct: 55, badge: {kind: "in", label: "In prod"}},
    slots: "6/10",
    due: "May 14",
    dueSub: "9d left",
  },
  {
    name: "Studio Memberships Q2",
    type: "Service UGC",
    platforms: ["TIKTOK"],
    client: "Fjord Fitness Co.",
    clientColor: "oklch(0.55 0.12 50)",
    stage: {bar: null, pct: 30, pill: "Creator match"},
    slots: "2/8",
    due: "May 9",
    dueSub: "4d · delayed",
    late: true,
  },
  {
    name: "Tasting Room — Local Lift",
    type: "Service UGC",
    platforms: ["REELS", "TIKTOK"],
    client: "Cedar & Grain",
    clientColor: "oklch(0.45 0.1 145)",
    stage: {bar: null, pct: 18, pill: "Brief ready"},
    slots: "0/6",
    due: "May 22",
    dueSub: "17d left",
  },
  {
    name: "Hydrate & Glow — Always-On",
    type: "Product UGC",
    platforms: ["REELS"],
    client: "Pelham & Lane",
    clientColor: "oklch(0.5 0.1 280)",
    stage: {bar: "ok", pct: 90, badge: {kind: "ok", label: "Delivered"}},
    slots: "5/5",
    due: "May 2",
    dueSub: "complete",
  },
  {
    name: "Backcountry Pack — Hero Spots",
    type: "Product UGC",
    platforms: ["YOUTUBE"],
    client: "Northwind Outdoors",
    clientColor: "oklch(0.55 0.13 195)",
    stage: {bar: "warn", pct: 60, badge: {kind: "rev", label: "Revision"}},
    slots: "3/4",
    due: "May 11",
    dueSub: "6d left",
  },
];

/* Attention items */
export const ATTENTION_ITEMS = [
  {
    icon: "danger",
    iconPath: "M12 6v6l4 2 M12 22a10 10 0 100-20 10 10 0 000 20z",
    title: "Video overdue · Slot 04",
    meta: ["Northwind · Spring Trail Relaunch", "2d late"],
    metaMono: 1,
    cta: "Reassign creator →",
  },
  {
    icon: "warn",
    iconPath: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M9 13h6 M9 17h6",
    title: "Script needs your review",
    meta: ["Pelham & Lane · Bestseller Refresh", "3 variants"],
    cta: "Open script editor →",
  },
  {
    icon: "accent",
    iconPath: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M22 11h-6 M19 8v6",
    title: "Creator hasn't accepted invite",
    meta: ["Fjord Fitness · Studio Memberships", "36h pending"],
    metaMono: 1,
    cta: "Send replacement match →",
  },
  {
    icon: "",
    iconPath: "M9 11l3 3L22 4 M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
    title: "2 videos waiting on client approval",
    meta: ["Northwind · Backcountry Pack", "Sent yesterday"],
    cta: "Nudge client →",
  },
  {
    icon: "warn",
    iconPath: "M3 3v18h18 M18 9 13 14l-3-3-5 5",
    title: "QC requested 1 revision",
    meta: ["Northwind · Hero Spots / Slot 02", "Audio sync"],
    cta: "Send back to creator →",
  },
  {
    icon: "ok",
    iconPath: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M7 10l5 5 5-5 M12 15V3",
    title: "Deliverable ready · 5 videos",
    meta: ["Pelham & Lane · Hydrate & Glow", "Approved May 2"],
    cta: "Share with client →",
  },
];

/* Pipeline (production / QC tracker) */
export const PIPELINE = [
  {
    name: "Assigned",
    dot: "",
    count: 5,
    cards: [
      {slot: "FF–STU·07", initials: "JK", creator: "Jonas K.", ctx: "Fjord · Studio Memberships", dueLabel: "Brief sent", dueValue: "May 4"},
      {slot: "CG–TR·02", initials: "SA", creator: "Sara A.", ctx: "Cedar & Grain · Tasting Room", dueLabel: "Brief sent", dueValue: "May 5"},
      {slot: "CG–TR·04", initials: "RM", creator: "Riya M.", ctx: "Cedar & Grain · Tasting Room", dueLabel: "Brief sent", dueValue: "May 5"},
    ],
  },
  {
    name: "Filming",
    dot: "accent",
    count: 9,
    cards: [
      {slot: "NW–STR·05", initials: "DH", creator: "Dani H.", ctx: "Northwind · Spring Trail", dueLabel: "Due", dueValue: "May 7"},
      {slot: "PL–LIP·03", initials: "EC", creator: "Eve C.", ctx: "Pelham · Bestseller", dueLabel: "Due", dueValue: "May 9"},
      {slot: "PL–LIP·06", initials: "TY", creator: "Tomi Y.", ctx: "Pelham · Bestseller", dueLabel: "Due", dueValue: "May 9"},
    ],
  },
  {
    name: "Uploaded",
    dot: "",
    count: 4,
    cards: [
      {slot: "NW–STR·01", initials: "AB", creator: "Alex B.", ctx: "Northwind · Spring Trail", dueLabel: "Awaiting QC", dueValue: "2h ago"},
      {slot: "NW–STR·03", initials: "LM", creator: "Liam M.", ctx: "Northwind · Spring Trail", dueLabel: "Awaiting QC", dueValue: "5h ago"},
    ],
  },
  {
    name: "QC review",
    dot: "warn",
    count: 3,
    cards: [
      {slot: "NW–STR·02", initials: "PR", creator: "Priya R.", ctx: "Northwind · Spring Trail", dueLabel: "QC in progress", dueValue: "— ULAMAX", late: true},
      {slot: "PL–LIP·01", initials: "MR", creator: "Mara R.", ctx: "Pelham · Bestseller", dueLabel: "QC queued", dueValue: "— ULAMAX"},
    ],
  },
  {
    name: "Revision",
    dot: "danger",
    count: 2,
    cards: [
      {slot: "NW–HRO·02", initials: "KS", creator: "Kira S.", ctx: "Northwind · Hero Spots", dueLabel: "Audio sync", dueValue: "Returned", late: true},
      {slot: "FF–STU·02", initials: "JN", creator: "Jules N.", ctx: "Fjord · Studio Memberships", dueLabel: "Hook rewrite", dueValue: "Returned", late: true},
    ],
  },
  {
    name: "Approved",
    dot: "ok",
    count: 8,
    cards: [
      {slot: "PL–HYD·02", initials: "SO", creator: "Sam O.", ctx: "Pelham · Hydrate & Glow", dueLabel: "Client approved", dueValue: "May 2"},
      {slot: "PL–HYD·03", initials: "VC", creator: "Vera C.", ctx: "Pelham · Hydrate & Glow", dueLabel: "Client approved", dueValue: "May 2"},
    ],
  },
  {
    name: "Delivered",
    dot: "ok",
    count: 5,
    cards: [
      {slot: "PL–HYD·01", initials: "SO", creator: "Sam O.", ctx: "Pelham · Hydrate & Glow", dueLabel: "Sent to client", dueValue: "May 3"},
      {slot: "PL–HYD·04", initials: "VC", creator: "Vera C.", ctx: "Pelham · Hydrate & Glow", dueLabel: "Sent to client", dueValue: "May 3"},
      {slot: "PL–HYD·05", initials: "RT", creator: "Ren T.", ctx: "Pelham · Hydrate & Glow", dueLabel: "Sent to client", dueValue: "May 3"},
    ],
  },
];
