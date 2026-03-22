import { useState, useRef } from "react";
import { CATEGORIES } from "../../constants";
import "./index.css";

/**
 * SearchBar
 *
 * Controlled search input with category chip filters.
 * Calls onSearch(query, categoryId) on form submit or category toggle.
 *
 * @param {{ onSearch: Function, defaultQuery?: string, defaultCategoryId?: string|null, autoFocus?: boolean }} props
 */
export default function SearchBar({
  onSearch,
  defaultQuery = "",
  defaultCategoryId = null,
  autoFocus = false,
}) {
  const [query, setQuery]       = useState(defaultQuery);
  const [categoryId, setCatId]  = useState(defaultCategoryId);
  const inputRef                = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSearch(query.trim(), categoryId);
  };

  const handleCategoryToggle = (id) => {
    const next = categoryId === id ? null : id;
    setCatId(next);
    onSearch(query.trim(), next);
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <div className="search-bar">
      <form className="search-bar__form" onSubmit={handleSubmit} role="search">
        <span className="search-bar__icon" aria-hidden="true">🔍</span>
        <input
          ref={inputRef}
          className="search-bar__input"
          type="search"
          placeholder="Search topics, posts, tags…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={autoFocus}
          aria-label="Search posts"
        />
        {query && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
        <button type="submit" className="search-bar__submit">
          Search
        </button>
      </form>

      <div className="search-bar__categories" role="group" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`search-bar__chip ${categoryId === cat.id ? "search-bar__chip--active" : ""}`}
            style={{ "--chip-color": cat.color }}
            onClick={() => handleCategoryToggle(cat.id)}
            aria-pressed={categoryId === cat.id}
          >
            <span aria-hidden="true">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
