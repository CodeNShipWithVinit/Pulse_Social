import { CATEGORY_MAP } from "../../constants";
import "./index.css";

/**
 * FilterChips
 *
 * Displays active search filters as dismissible chips.
 * Shown on the SearchPage when query or category filters are set.
 *
 * @param {{
 *   query: string,
 *   categoryId: string|null,
 *   onRemoveQuery: Function,
 *   onRemoveCategory: Function,
 *   onClearAll: Function,
 * }} props
 */
export default function FilterChips({
  query,
  categoryId,
  onRemoveQuery,
  onRemoveCategory,
  onClearAll,
}) {
  const category = categoryId ? CATEGORY_MAP[categoryId] : null;
  if (!query && !categoryId) return null;

  return (
    <div className="filter-chips" role="group" aria-label="Active filters">
      {category && (
        <span
          className="filter-chips__chip"
          style={{ "--chip-color": category.color }}
        >
          {category.icon} {category.label}
          <button
            className="filter-chips__remove"
            onClick={onRemoveCategory}
            aria-label={`Remove ${category.label} filter`}
          >
            ✕
          </button>
        </span>
      )}

      {query && (
        <span className="filter-chips__chip filter-chips__chip--query">
          🔍 {query}
          <button
            className="filter-chips__remove"
            onClick={onRemoveQuery}
            aria-label="Remove search query"
          >
            ✕
          </button>
        </span>
      )}

      <button
        className="filter-chips__clear-all"
        onClick={onClearAll}
        aria-label="Clear all filters"
      >
        Clear all
      </button>
    </div>
  );
}
