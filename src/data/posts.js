import RAW_POSTS from "./rawPosts";
import { engagementScore } from "../utils/engagementScore";
import { HOT_TOPICS_COUNT } from "../constants/sortOptions";

/**
 * ALL_POSTS — the full, unranked post array.
 * Use for search and category browsing.
 */
export const ALL_POSTS = RAW_POSTS;

/**
 * HOT_TOPICS — top N posts ranked by engagement score.
 * Computed once at module load; in production this would be
 * served from a pre-computed Redis sorted set or CDN edge cache.
 *
 * Each post gets an additional `rank` field (1-based).
 */
export const HOT_TOPICS = [...RAW_POSTS]
  .sort((a, b) => engagementScore(b) - engagementScore(a))
  .slice(0, HOT_TOPICS_COUNT)
  .map((post, index) => ({ ...post, rank: index + 1 }));

export default ALL_POSTS;
