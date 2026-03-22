import { CATEGORIES } from "../../constants";
import "./index.css";

/**
 * CategoryStrip
 *
 * Horizontally scrollable category pill bar sitting below the hero.
 * "All Topics" pill resets the filter; individual pills toggle a category.
 *
 * @param {{ activeCategoryId: string|null, onToggle: Function, onClearAll: Function }} props
 */
export default function CategoryStrip({ activeCategoryId, onToggle, onClearAll }) {
  return (
    <div className="cat-strip" role="toolbar" aria-label="Filter by category">
      <div className="cat-strip__inner">
        <button
          className={`cat-strip__pill ${!activeCategoryId ? "cat-strip__pill--all" : ""}`}
          onClick={onClearAll}
          aria-pressed={!activeCategoryId}
        >
          All Topics
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`cat-strip__pill ${activeCategoryId === cat.id ? "cat-strip__pill--active" : ""}`}
            style={{ "--cat-color": cat.color }}
            onClick={() => onToggle(cat.id)}
            aria-pressed={activeCategoryId === cat.id}
          >
            <span aria-hidden="true">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
