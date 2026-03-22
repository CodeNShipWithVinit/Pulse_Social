import { useNavigation } from "../../context";
import { useFeed } from "../../hooks";
import { CATEGORY_MAP } from "../../constants";
import {
  Navbar, TickerBar, HeroSection, CategoryStrip,
  FeedControls, PostGrid, CategorySidebar, EmptyState,
} from "../../components";
import "./index.css";

/**
 * LandingPage
 *
 * Default hot-topics landing page. Renders:
 *   Navbar → Ticker → Hero (with SearchBar) → CategoryStrip → Feed + Sidebar
 *
 * Feed state (filter + sort) is managed by the useFeed hook.
 */
export default function LandingPage() {
  const { navigateToSearch } = useNavigation();
  const { posts, activeCategoryId, sort, setSort, toggleCategory, clearCategory } = useFeed();

  const activeCat = activeCategoryId ? CATEGORY_MAP[activeCategoryId] : null;
  const feedTitle = activeCat
    ? `${activeCat.icon} ${activeCat.label}`
    : "🔥 Top 20 Hot Topics";

  return (
    <div className="landing-page">
      <Navbar />
      <TickerBar />
      <HeroSection onSearch={navigateToSearch} />

      <CategoryStrip
        activeCategoryId={activeCategoryId}
        onToggle={toggleCategory}
        onClearAll={clearCategory}
      />

      <div className="landing-page__layout">
        {/* Main feed */}
        <main className="landing-page__feed">
          <FeedControls
            title={feedTitle}
            count={posts.length}
            sort={sort}
            onSortChange={setSort}
          />

          {posts.length === 0 ? (
            <EmptyState
              icon="📭"
              title="No hot topics here"
              message="This category has no trending posts right now."
              actionLabel="Show all topics"
              onAction={clearCategory}
            />
          ) : (
            <PostGrid
              posts={posts}
              showRank={sort === "rank"}
              onCategoryClick={(id) => navigateToSearch("", id)}
            />
          )}
        </main>

        {/* Sidebar */}
        <aside className="landing-page__sidebar">
          <CategorySidebar
            activeCategoryId={activeCategoryId}
            onCategoryClick={(id) => navigateToSearch("", id)}
          />
        </aside>
      </div>
    </div>
  );
}
