import { SORT_OPTIONS } from "../../constants";
import "./index.css";

/**
 * FeedControls
 *
 * Header bar for the hot-topics feed: title, post count, and sort selector.
 *
 * @param {{ title: string, count: number, sort: string, onSortChange: Function }} props
 */
export default function FeedControls({ title, count, sort, onSortChange }) {
  return (
    <div className="feed-controls">
      <h2 className="feed-controls__title">{title}</h2>

      <div className="feed-controls__right">
        <span className="feed-controls__count">
          {count} post{count !== 1 ? "s" : ""}
        </span>

        <label className="feed-controls__sort-label" htmlFor="feed-sort">
          <span className="sr-only">Sort by</span>
          <select
            id="feed-sort"
            className="feed-controls__sort-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort posts"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
