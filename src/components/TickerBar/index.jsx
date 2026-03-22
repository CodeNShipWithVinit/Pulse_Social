import { HOT_TOPICS } from "../../data";
import "./index.css";

/**
 * TickerBar
 * Horizontally scrolling live headline ticker showing top 10 hot topics.
 * Track is duplicated for a seamless CSS infinite-loop animation.
 * Hovering pauses so users can read individual items.
 */
export default function TickerBar() {
  const items = [...HOT_TOPICS.slice(0, 10), ...HOT_TOPICS.slice(0, 10)];
  return (
    <div className="ticker" role="marquee" aria-label="Trending headlines">
      <div className="ticker__label" aria-hidden="true">
        <span className="ticker__dot" />
        LIVE
      </div>
      <div className="ticker__track-wrap">
        <div className="ticker__track">
          {items.map((post, i) => (
            <span key={`${post.id}-${i}`} className="ticker__item">
              <span className="ticker__rank">#{post.rank}</span>
              {post.title}
              <span className="ticker__sep" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
