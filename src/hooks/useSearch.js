import { useState, useMemo } from "react";
import { ALL_POSTS } from "../data";
import { filterPosts } from "../utils";

/**
 * useSearch
 *
 * Manages search page state: text query and category filter.
 * Derives filtered results from ALL_POSTS on every relevant change.
 *
 * @param {string}      initialQuery      - Query string passed from navigation
 * @param {string|null} initialCategoryId - Category id passed from navigation
 */
export function useSearch(initialQuery = "", initialCategoryId = null) {
  const [query, setQuery]           = useState(initialQuery);
  const [categoryId, setCategoryId] = useState(initialCategoryId);

  const toggleCategory = (id) =>
    setCategoryId((prev) => (prev === id ? null : id));

  const clearAll = () => {
    setQuery("");
    setCategoryId(null);
  };

  const results = useMemo(
    () => filterPosts(ALL_POSTS, query, categoryId),
    [query, categoryId]
  );

  const hasFilters = Boolean(query.trim() || categoryId);

  return {
    query,
    setQuery,
    categoryId,
    setCategoryId,
    toggleCategory,
    clearAll,
    results,
    hasFilters,
  };
}
