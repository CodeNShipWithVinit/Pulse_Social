/**
 * Filters a list of posts by a free-text query and/or a category id.
 * Matches against: title, body, tags[], and author fields.
 *
 * @param {Object[]} posts       - Full post array to search
 * @param {string}   query       - Free-text search string
 * @param {string|null} categoryId - Category id to restrict results
 * @returns {Object[]}
 */
export function filterPosts(posts, query = "", categoryId = null) {
  const q = query.toLowerCase().trim();

  return posts.filter((post) => {
    const matchesCategory = !categoryId || post.category === categoryId;
    if (!matchesCategory) return false;
    if (!q) return true;

    return (
      post.title.toLowerCase().includes(q) ||
      post.body.toLowerCase().includes(q) ||
      post.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      post.author.toLowerCase().includes(q)
    );
  });
}
