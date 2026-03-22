/**
 * Category definitions for the platform.
 * Each category has a unique id, display label, CSS color variable,
 * an emoji icon, and a short description shown in the sidebar.
 */
export const CATEGORIES = [
  {
    id: "tech",
    label: "Technology",
    color: "var(--cat-tech)",
    icon: "⚡",
    description: "AI, software, gadgets",
  },
  {
    id: "sports",
    label: "Sports",
    color: "var(--cat-sports)",
    icon: "🏆",
    description: "Games, athletes, records",
  },
  {
    id: "entertainment",
    label: "Entertainment",
    color: "var(--cat-entertainment)",
    icon: "🎬",
    description: "Film, music, culture",
  },
  {
    id: "politics",
    label: "Politics",
    color: "var(--cat-politics)",
    icon: "🗳️",
    description: "Policy, elections, world",
  },
  {
    id: "science",
    label: "Science",
    color: "var(--cat-science)",
    icon: "🔬",
    description: "Research, space, nature",
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    color: "var(--cat-lifestyle)",
    icon: "✨",
    description: "Health, travel, food",
  },
  {
    id: "business",
    label: "Business",
    color: "var(--cat-business)",
    icon: "📈",
    description: "Markets, startups, economy",
  },
  {
    id: "art",
    label: "Art & Design",
    color: "var(--cat-art)",
    icon: "🎨",
    description: "Creativity, fashion, NFTs",
  },
];

/** Lookup map for O(1) category access by id */
export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
