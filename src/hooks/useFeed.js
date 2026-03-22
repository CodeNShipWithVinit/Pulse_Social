import { useState, useMemo } from "react";
import { HOT_TOPICS } from "../data";

/**
 * useFeed
 *
 * Manages the Hot Topics feed state: active category filter and sort order.
 * Returns the filtered+sorted post list plus state setters.
 *
 * @returns {{
 *   posts: Object[],
 *   activeCategoryId: string|null,
 *   sort: string,
 *   setSort: Function,
 *   toggleCategory: Function,
 *   clearCategory: Function,
 * }}
 */
export function useFeed() {
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [sort, setSort] = useState("rank");

  const toggleCategory = (id) =>
    setActiveCategoryId((prev) => (prev === id ? null : id));

  const clearCategory = () => setActiveCategoryId(null);

  const posts = useMemo(() => {
    const base = activeCategoryId
      ? HOT_TOPICS.filter((p) => p.category === activeCategoryId)
      : HOT_TOPICS;

    if (sort === "likes")    return [...base].sort((a, b) => b.likes    - a.likes);
    if (sort === "comments") return [...base].sort((a, b) => b.comments - a.comments);
    if (sort === "recent")   return [...base].sort((a, b) => a.time.localeCompare(b.time));
    return base; // default: pre-sorted by rank
  }, [activeCategoryId, sort]);

  return { posts, activeCategoryId, sort, setSort, toggleCategory, clearCategory };
}
