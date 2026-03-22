/**
 * Computes a weighted engagement score for a post.
 * Comments and reposts are weighted higher than passive likes
 * because they represent active user intent.
 *
 * Score = likes + (comments × 3) + (reposts × 2)
 *
 * @param {{ likes: number, comments: number, reposts: number }} post
 * @returns {number}
 */
export function engagementScore({ likes, comments, reposts }) {
  return likes + comments * 3 + reposts * 2;
}
