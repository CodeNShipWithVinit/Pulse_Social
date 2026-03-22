import { CATEGORIES } from "../../constants";
import "./index.css";

/**
 * ExploreCats
 *
 * Category grid shown on the SearchPage when no filters are active.
 * Clicking a card calls onCategoryClick(categoryId).
 *
 * @param {{ onCategoryClick: Function }} props
 */
export default function ExploreCats({ onCategoryClick }) {
  return (
    <section className="explore-cats" aria-label="Browse by category">
      <h3 className="explore-cats__heading">Browse by Category</h3>

      <div className="explore-cats__grid">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className="explore-cats__card"
            style={{ "--cat-color": cat.color }}
            onClick={() => onCategoryClick(cat.id)}
            aria-label={`Browse ${cat.label}: ${cat.description}`}
          >
            <span className="explore-cats__icon" aria-hidden="true">
              {cat.icon}
            </span>
            <span className="explore-cats__label">{cat.label}</span>
            <span className="explore-cats__desc">{cat.description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
