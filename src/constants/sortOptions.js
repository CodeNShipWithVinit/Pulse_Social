/**
 * Sort options available in the feed controls dropdown.
 * `value` is used as the sort key in useFeed hook.
 */
export const SORT_OPTIONS = [
  { value: "rank",     label: "🔥 Hot Rank" },
  { value: "likes",    label: "❤️  Most Liked" },
  { value: "comments", label: "💬 Most Discussed" },
  { value: "recent",   label: "🕐 Recent" },
];

/** Number of posts displayed on the Hot Topics landing page */
export const HOT_TOPICS_COUNT = 20;
