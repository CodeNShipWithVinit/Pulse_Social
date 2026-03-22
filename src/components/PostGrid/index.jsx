import PostCard from "../PostCard";
import "./index.css";

/**
 * PostGrid
 *
 * Responsive CSS grid that renders a list of PostCard items.
 * Handles the staggered fade-up animation delay per card.
 *
 * @param {{ posts: Object[], showRank?: boolean, onCategoryClick: Function }} props
 */
export default function PostGrid({ posts, showRank = false, onCategoryClick }) {
  return (
    <div className="post-grid" role="feed" aria-label="Posts">
      {posts.map((post, index) => (
        <div
          key={post.id}
          className="post-grid__item"
          style={{ animationDelay: `${index * 0.04}s` }}
        >
          <PostCard
            post={post}
            rank={showRank ? post.rank ?? index + 1 : undefined}
            onCategoryClick={onCategoryClick}
          />
        </div>
      ))}
    </div>
  );
}
