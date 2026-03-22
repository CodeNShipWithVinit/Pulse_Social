import { CATEGORY_MAP } from "../../constants";
import { formatNumber } from "../../utils";
import { usePostActions } from "../../hooks";
import "./index.css";

/**
 * PostCard
 *
 * Displays a single post with engagement actions (like, comment, repost).
 * Like/repost use optimistic local state via usePostActions hook.
 *
 * @param {{
 *   post: Object,
 *   rank?: number,
 *   onCategoryClick?: (categoryId: string) => void,
 * }} props
 */
export default function PostCard({ post, rank, onCategoryClick }) {
  const { liked, reposted, toggleLike, toggleRepost } = usePostActions();
  const category = CATEGORY_MAP[post.category];

  return (
    <article
      className="post-card"
      style={{ "--cat-color": category?.color }}
      aria-label={post.title}
    >
      {/* Rank badge */}
      {rank !== undefined && (
        <div className="post-card__rank" aria-label={`Rank ${rank}`}>
          <span className="post-card__rank-number">{rank}</span>
          {rank <= 3 && <span aria-hidden="true">🔥</span>}
        </div>
      )}

      {/* Gradient glow overlay */}
      <div className="post-card__glow" aria-hidden="true" />

      <div className="post-card__body">
        {/* Header: category · trending · time */}
        <header className="post-card__header">
          <button
            className="post-card__category"
            onClick={() => onCategoryClick?.(post.category)}
            aria-label={`Filter by ${category?.label}`}
          >
            <span aria-hidden="true">{category?.icon}</span>
            {category?.label}
          </button>

          {post.trending && (
            <span className="post-card__trending-badge" aria-label="Trending">
              TRENDING
            </span>
          )}

          <span className="post-card__time">{post.time} ago</span>
        </header>

        {/* Title */}
        <h2 className="post-card__title">{post.title}</h2>

        {/* Body preview */}
        <p className="post-card__preview">{post.body}</p>

        {/* Tags */}
        <div className="post-card__tags" aria-label="Tags">
          {post.tags.map((tag) => (
            <span key={tag} className="post-card__tag">
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer: author + actions */}
        <footer className="post-card__footer">
          <div className="post-card__author">
            <div
              className="post-card__avatar"
              style={{ background: `linear-gradient(135deg, ${category?.color}, color-mix(in srgb, ${category?.color} 50%, var(--bg)))` }}
              aria-hidden="true"
            >
              {post.avatar}
            </div>
            <span className="post-card__author-name">{post.author}</span>
          </div>

          <div className="post-card__actions" role="group" aria-label="Post actions">
            <button
              className={`post-card__action ${liked ? "post-card__action--active" : ""}`}
              onClick={toggleLike}
              aria-label={liked ? "Unlike post" : "Like post"}
              aria-pressed={liked}
            >
              <span aria-hidden="true">{liked ? "❤️" : "🤍"}</span>
              {formatNumber(post.likes + (liked ? 1 : 0))}
            </button>

            <button className="post-card__action" aria-label="View comments">
              <span aria-hidden="true">💬</span>
              {formatNumber(post.comments)}
            </button>

            <button
              className={`post-card__action ${reposted ? "post-card__action--active" : ""}`}
              onClick={toggleRepost}
              aria-label={reposted ? "Undo repost" : "Repost"}
              aria-pressed={reposted}
            >
              <span aria-hidden="true">🔁</span>
              {formatNumber(post.reposts + (reposted ? 1 : 0))}
            </button>
          </div>
        </footer>
      </div>
    </article>
  );
}
