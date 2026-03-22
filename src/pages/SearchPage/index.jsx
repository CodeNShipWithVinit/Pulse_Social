import { useNavigation } from "../../context";
import { useSearch } from "../../hooks";
import { CATEGORY_MAP } from "../../constants";
import {
  Navbar, SearchBar, FilterChips, ExploreCats,
  PostGrid, CategorySidebar, EmptyState,
} from "../../components";
import "./index.css";

/**
 * SearchPage
 *
 * Explore / search page. Initialises from NavigationContext so the URL-like
 * state (query + category) is preserved when navigating back.
 *
 * Renders:
 *   Navbar → SearchBar (top bar) → Results header → FilterChips → Content
 *   Content is one of:
 *     - ExploreCats grid  (no filters active)
 *     - PostGrid          (filters active, results found)
 *     - EmptyState        (filters active, no results)
 */
export default function SearchPage() {
  const { searchQuery, selectedCategory, navigateToSearch, navigateHome } = useNavigation();

  const {
    query, setQuery,
    categoryId, setCategoryId,
    toggleCategory, clearAll,
    results, hasFilters,
  } = useSearch(searchQuery, selectedCategory);

  const activeCat = categoryId ? CATEGORY_MAP[categoryId] : null;

  /** Handle SearchBar submissions — sync to context so nav works */
  const handleSearch = (q, catId) => {
    setQuery(q);
    setCategoryId(catId);
    navigateToSearch(q, catId);
  };

  const handleCategoryClick = (id) => {
    const next = categoryId === id ? null : id;
    toggleCategory(id);
    navigateToSearch(query, next);
  };

  /** Build the results heading text */
  const resultHeading = () => {
    if (!hasFilters) return "All Posts";
    const parts = [];
    if (activeCat) parts.push(`${activeCat.icon} ${activeCat.label}`);
    if (query)     parts.push(`"${query}"`);
    return parts.join(" · ");
  };

  return (
    <div className="search-page">
      <Navbar />

      {/* Sticky search bar area */}
      <div className="search-page__top-bar">
        <div className="search-page__top-bar-inner">
          <SearchBar
            onSearch={handleSearch}
            defaultQuery={query}
            defaultCategoryId={categoryId}
            autoFocus={!query}
          />
        </div>
      </div>

      <div className="search-page__layout">
        {/* Main content */}
        <main className="search-page__main">
          {/* Results header */}
          <div className="search-page__results-header">
            <h2 className="search-page__results-title">{resultHeading()}</h2>
            {hasFilters && (
              <span className="search-page__results-count">
                {results.length} result{results.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          {/* Active filter chips */}
          <FilterChips
            query={query}
            categoryId={categoryId}
            onRemoveQuery={() => handleSearch("", categoryId)}
            onRemoveCategory={() => handleSearch(query, null)}
            onClearAll={() => { clearAll(); navigateToSearch("", null); }}
          />

          {/* Content area */}
          {!hasFilters ? (
            <>
              <ExploreCats onCategoryClick={handleCategoryClick} />
              <PostGrid posts={results} onCategoryClick={handleCategoryClick} />
            </>
          ) : results.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No posts found"
              message={`Nothing matched "${query}"${activeCat ? ` in ${activeCat.label}` : ""}. Try a different search or browse all posts.`}
              actionLabel="Browse all posts"
              onAction={() => { clearAll(); navigateToSearch("", null); }}
            />
          ) : (
            <PostGrid posts={results} onCategoryClick={handleCategoryClick} />
          )}
        </main>

        {/* Sidebar */}
        <aside className="search-page__sidebar">
          <CategorySidebar
            activeCategoryId={categoryId}
            onCategoryClick={handleCategoryClick}
          />
        </aside>
      </div>
    </div>
  );
}
