import { createContext, useContext, useState, useCallback } from "react";

/**
 * NavigationContext
 *
 * Provides a lightweight client-side "router" for switching between
 * the Landing page and the Search/Explore page.
 *
 * In a production app this would be replaced by React Router or
 * Next.js routing; this context keeps the demo self-contained.
 */

const NavigationContext = createContext(null);

export const PAGES = /** @type {const} */ ({
  LANDING: "landing",
  SEARCH: "search",
});

/**
 * NavigationProvider — wrap the app root with this.
 */
export function NavigationProvider({ children }) {
  const [page, setPage] = useState(PAGES.LANDING);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  /** Navigate to search with an optional query and/or category filter */
  const navigateToSearch = useCallback((query = "", category = null) => {
    setSearchQuery(query);
    setSelectedCategory(category);
    setPage(PAGES.SEARCH);
  }, []);

  /** Return to the landing (Hot Topics) page */
  const navigateHome = useCallback(() => {
    setPage(PAGES.LANDING);
    setSearchQuery("");
    setSelectedCategory(null);
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        page,
        searchQuery,
        selectedCategory,
        navigateToSearch,
        navigateHome,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

/**
 * useNavigation — consume navigation context in any component.
 * Throws if used outside <NavigationProvider>.
 */
export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return ctx;
}
