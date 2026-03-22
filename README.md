# 🔥 PULSE — Social Media Hot Topics Platform

A production-structured React application implementing a social media platform with a **Hot Topics** landing feed, real-time ticker, category filtering, search, and explore features.

---

## 📁 Project Structure

```
src/
├── App.jsx                          # Root component — mounts provider + router
├── styles/
│   └── globals.css                  # Design tokens, resets, keyframes
│
├── constants/                       # Static application-wide data
│   ├── categories.js                # CATEGORIES array + CATEGORY_MAP lookup
│   ├── sortOptions.js               # SORT_OPTIONS + HOT_TOPICS_COUNT
│   └── index.js                     # Barrel export
│
├── utils/                           # Pure helper functions (no React)
│   ├── formatNumber.js              # 142800 → "142.8K"
│   ├── engagementScore.js           # likes + comments×3 + reposts×2
│   ├── filterPosts.js               # Full-text + category filter
│   └── index.js                     # Barrel export
│
├── data/                            # Data layer
│   ├── rawPosts.js                  # 30 mock posts (production: API/CDN)
│   ├── posts.js                     # Derives ALL_POSTS + HOT_TOPICS (ranked top 20)
│   └── index.js                     # Barrel export
│
├── context/                         # React Context — app-wide shared state
│   ├── NavigationContext.jsx        # Client router: page + query + category
│   └── index.js                     # Barrel export
│
├── hooks/                           # Custom React hooks
│   ├── useFeed.js                   # Hot topics feed: filter + sort state
│   ├── useSearch.js                 # Search page: query + category + results
│   ├── usePostActions.js            # Optimistic like/repost toggle per post
│   └── index.js                     # Barrel export
│
├── components/                      # Reusable UI components (each has own folder)
│   ├── Navbar/                      # Sticky top nav bar
│   ├── TickerBar/                   # Live scrolling headline ticker
│   ├── HeroSection/                 # Landing hero with animated orbs + SearchBar
│   ├── SearchBar/                   # Controlled search input + category chips
│   ├── CategoryStrip/               # Horizontal scrollable category pill filter
│   ├── CategorySidebar/             # Sidebar category list with counts + stats
│   ├── PostCard/                    # Single post card with actions
│   ├── PostGrid/                    # Responsive CSS grid of PostCards
│   ├── FeedControls/                # Feed title + post count + sort selector
│   ├── FilterChips/                 # Active filter dismissal chips
│   ├── ExploreCats/                 # Category discovery grid (no-filter state)
│   ├── EmptyState/                  # Zero-results / empty feed UI
│   └── index.js                     # Barrel export — import from "components"
│
└── pages/                           # Page-level components (compose components)
    ├── LandingPage/                 # Hot Topics feed (default route)
    ├── SearchPage/                  # Search + Explore page
    └── index.js                     # Barrel export
```

Each component folder contains:
```
ComponentName/
  ├── index.jsx    ← component logic
  └── index.css    ← scoped styles (BEM naming)
```

---

## 🏗️ Architecture Overview

### Routing
A lightweight `NavigationContext` replaces a full router to keep the demo self-contained. In production, swap it for **React Router v6** or **Next.js App Router** — the page components are already isolated.

```
NavigationProvider
└── AppRouter            reads page from context
    ├── <LandingPage />  page === "landing"
    └── <SearchPage />   page === "search"
```

### Hot Topics Algorithm
Posts are ranked once at module load using a weighted engagement score:

```
score = likes + (comments × 3) + (reposts × 2)
```

The top 20 posts become `HOT_TOPICS` with a `rank` field assigned. In production this computation runs server-side and is served from a **Redis sorted set** or **CDN edge cache**, refreshed every 60 seconds.

### State Management
| Layer | Tool | Responsibility |
|---|---|---|
| App routing | `NavigationContext` | Current page, search query, active category |
| Feed state | `useFeed` hook | Category filter + sort for landing feed |
| Search state | `useSearch` hook | Query + category filter + derived results |
| Post actions | `usePostActions` hook | Optimistic like/repost toggle per card |

### Data Flow
```
rawPosts.js
    ↓  engagementScore() + sort + slice
posts.js  →  ALL_POSTS (30)
          →  HOT_TOPICS (top 20, ranked)
                    ↓
           useFeed  →  filter by category → sort → PostGrid (LandingPage)
           useSearch → filterPosts(query, cat) → PostGrid (SearchPage)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9 or yarn ≥ 1.22

### Installation

```bash
git clone https://github.com/your-org/pulse-social.git
cd pulse-social
npm install
```

### Development

```bash
npm run dev
# App runs at http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔥 Hot Topics Feed | Top 20 posts ranked by weighted engagement score |
| 📡 Live Ticker | Scrolling headline bar with top 10 trending titles |
| 🗂️ Category Filter | Filter hot topics by any of 8 categories |
| 🔀 Sort Controls | Resort feed by rank, likes, comments, or recency |
| 🔍 Full-Text Search | Search across title, body, tags, and author |
| 🏷️ Category Explore | Browse all posts by category from Search page |
| 💬 Post Actions | Optimistic like / repost toggles per post |
| 📱 Responsive | Mobile-first, sidebar hidden on small screens |
| ♿ Accessible | ARIA roles, labels, `aria-pressed`, `aria-live` |

---

## 🎨 Design System

All design tokens are CSS custom properties defined in `src/styles/globals.css`:

```css
/* Backgrounds */    --bg, --bg-2, --bg-3, --surface, --surface-2
/* Text */          --text, --text-2, --text-3
/* Brand */         --accent (#ff6b35), --accent-2 (#ff9500)
/* Hot */           --hot (#ff3366)
/* Categories */    --cat-tech, --cat-sports, --cat-entertainment ...
/* Typography */    --font-display ('Syne'), --font-body ('DM Sans')
/* Shape */         --radius (14px), --radius-sm (8px)
/* Motion */        --transition (0.2s cubic-bezier)
```

Component styles use **BEM naming** (`.post-card__title`, `.cat-sidebar__row--active`) and reference tokens via `var()`.

---

## 🧩 Component Contracts

### `<PostCard post rank? onCategoryClick? />`
| Prop | Type | Description |
|---|---|---|
| `post` | `Object` | Post data object |
| `rank` | `number?` | If provided, shows rank badge (🔥 for top 3) |
| `onCategoryClick` | `Function?` | Called with `categoryId` when category badge clicked |

### `<SearchBar onSearch defaultQuery? defaultCategoryId? autoFocus? />`
| Prop | Type | Description |
|---|---|---|
| `onSearch` | `(query, categoryId) => void` | Called on submit or category toggle |
| `defaultQuery` | `string` | Initial query string |
| `defaultCategoryId` | `string\|null` | Initially selected category |
| `autoFocus` | `boolean` | Focuses input on mount |

### `<EmptyState icon? title message? actionLabel? onAction? />`
| Prop | Type | Description |
|---|---|---|
| `title` | `string` | Bold heading |
| `message` | `string?` | Supporting text |
| `actionLabel` | `string?` | CTA button label |
| `onAction` | `Function?` | CTA button handler |

---

## 🔧 Extending the App

### Adding a new category
1. Add an entry to `src/constants/categories.js`
2. Add a CSS variable `--cat-<id>: #hexcolor;` to `src/styles/globals.css`
3. Add posts with `category: "<id>"` to `src/data/rawPosts.js`

### Connecting a real API
Replace `src/data/rawPosts.js` with an async fetch and update `posts.js` to export a `usePosts()` hook (React Query recommended):

```js
// src/hooks/usePosts.js
import { useQuery } from "@tanstack/react-query";
export function usePosts() {
  return useQuery({ queryKey: ["posts"], queryFn: () => fetch("/api/posts").then(r => r.json()) });
}
```

### Adding React Router
```bash
npm install react-router-dom
```
Replace `NavigationContext` with `<BrowserRouter>` and swap `useNavigation()` calls for `useNavigate()` / `useSearchParams()`.

---

## 📦 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 18 | UI library |
| Vite | 5 | Build tool + dev server |
| CSS Modules (BEM) | — | Scoped component styles |
| Google Fonts | — | Syne (display) + DM Sans (body) |

No state management library, no CSS framework — intentionally lean.

---

## 📜 License

MIT © 2026 PULSE Social
