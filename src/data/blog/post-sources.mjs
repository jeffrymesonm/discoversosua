/**
 * post-sources.mjs — The sources of some posts, for the pages that repeat their facts: if a post is
 * checked again, so are they.
 */
import { POSTS } from './index.mjs';

/**
 * @param {...string} ids - Post ids.
 * @returns {object[]} Their sources.
 * @throws {Error} For a post that does not exist.
 */
export function postSources(...ids) {
  return ids.flatMap((id) => {
    const post = POSTS.find((p) => p.id === id);
    if (!post) throw new Error(`No post ${id}`);
    return post.sources;
  });
}
