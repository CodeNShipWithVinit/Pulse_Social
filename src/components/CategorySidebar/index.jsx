import { CATEGORIES } from "../../constants";
import { ALL_POSTS, HOT_TOPICS } from "../../data";
import "./index.css";

/**
 * CategorySidebar
 *
 * Lists all categories with post counts and platform stats.
 * Clicking a row calls onCategoryClick(categoryId).
 *
 * @param {{ onCategoryClick: Function, activeCategoryId: string|null }} props
 */
export default function CategorySidebar({ onCategoryClick, activeCategoryId }) {
  return (
    <aside className="cat-sidebar" aria-label="Browse categories">
      <h3 className="cat-sidebar__heading">Categories</h3>

      <nav className="cat-sidebar__list">
        {CATEGORIES.map((cat) => {
          const count = ALL_POSTS.filter((p) => p.category === cat.id).length;
          const isActive = activeCategoryId === cat.id;

          return (
            <button
              key={cat.id}
              className={`cat-sidebar__row ${isActive ? "cat-sidebar__row--active" : ""}`}
              style={{ "--cat-color": cat.color }}
              onClick={() => onCategoryClick(cat.id)}
              aria-pressed={isActive}
              aria-label={`${cat.label}, ${count} posts`}
            >
              <span className="cat-sidebar__icon" aria-hidden="true">
                {cat.icon}
              </span>
              <div className="cat-sidebar__info">
                <span className="cat-sidebar__label">{cat.label}</span>
                <span className="cat-sidebar__desc">{cat.description}</span>
              </div>
              <span className="cat-sidebar__count" aria-hidden="true">
                {count}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="cat-sidebar__stats" aria-label="Platform stats">
        <div className="cat-sidebar__stat">
          <span>Total Posts</span>
          <strong>{ALL_POSTS.length}</strong>
        </div>
        <div className="cat-sidebar__stat">
          <span>Trending Now</span>
          <strong style={{ color: "var(--hot)" }}>{HOT_TOPICS.length}</strong>
        </div>
        <div className="cat-sidebar__stat">
          <span>Categories</span>
          <strong>{CATEGORIES.length}</strong>
        </div>
      </div>
    </aside>
  );
}
