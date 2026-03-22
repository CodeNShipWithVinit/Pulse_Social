import { useState } from "react";

/**
 * usePostActions
 *
 * Manages optimistic like and repost toggle state for a single post.
 * In production, each toggle would fire a debounced API mutation.
 *
 * @returns {{ liked: boolean, reposted: boolean, toggleLike: Function, toggleRepost: Function }}
 */
export function usePostActions() {
  const [liked,    setLiked]    = useState(false);
  const [reposted, setReposted] = useState(false);

  const toggleLike    = () => setLiked((v)    => !v);
  const toggleRepost  = () => setReposted((v) => !v);

  return { liked, reposted, toggleLike, toggleRepost };
}
