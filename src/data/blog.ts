export type { BlogBlock, BlogPostFull } from './blog/types';
export { blogPosts as rawBlogPosts } from './blog/posts';

import { blogPosts as rawBlogPosts } from './blog/posts';
import {
  altForBlogCoverPath,
  defaultBlogCoverAlt,
  resolveBlogGuideCover,
} from './blog/covers';
import { ARTICLE_EXPANSIONS } from './blog/articleExpansions';

function countWords(value: string): number {
  return value.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

function estimateReadTime(post: (typeof rawBlogPosts)[number], body: (typeof rawBlogPosts)[number]['body']): string {
  const blockWords = body.reduce((total, block) => {
    if (block.type === 'ul') return total + block.items.reduce((sum, item) => sum + countWords(item), 0);
    if (block.type === 'table') return total + [...block.headers, ...block.rows.flat()].reduce((sum, cell) => sum + countWords(cell), 0);
    if (block.type === 'cta' || block.type === 'image') return total;
    return total + countWords(block.text);
  }, 0);
  const faqWords = post.faqs?.reduce((sum, faq) => sum + countWords(faq.q) + countWords(faq.a), 0) ?? 0;
  return `${Math.max(1, Math.ceil((countWords(post.title) + countWords(post.desc) + blockWords + faqWords) / 220))} min read`;
}

function enrichBlogPost(post: (typeof rawBlogPosts)[number]): (typeof rawBlogPosts)[number] {
  const image = resolveBlogGuideCover(post.slug, post.image);
  const imageAlt = altForBlogCoverPath(image, post.title) || defaultBlogCoverAlt(post.title);
  const body = [
    ...post.body.filter((block) => block.type !== 'image'),
    ...(ARTICLE_EXPANSIONS[post.slug] ?? []),
  ];
  return { ...post, image, imageAlt, body, readTime: estimateReadTime(post, body) };
}

/** All guides with on-domain covers and no inline duplicate images in body. */
export const blogPosts = rawBlogPosts.map(enrichBlogPost);

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs() {
  const seen = new Set<string>();
  return blogPosts.reduce<string[]>((slugs, post) => {
    if (seen.has(post.slug)) return slugs;
    seen.add(post.slug);
    slugs.push(post.slug);
    return slugs;
  }, []);
}

/** Primary guides for featured slots — supporting posts remain fully indexable. */
export function isPrimaryBlogPost(post: (typeof blogPosts)[number]) {
  return !post.supportOf;
}

/** @deprecated use isPrimaryBlogPost for featured lists */
export function isIndexableBlogPost(post: (typeof blogPosts)[number]) {
  return isPrimaryBlogPost(post);
}

export function getFeaturedBlogPost() {
  const featured = blogPosts.find((p) => p.featured && isIndexableBlogPost(p));
  if (featured) return featured;
  return blogPosts.find(isIndexableBlogPost) ?? blogPosts[0];
}

export function getNonFeaturedBlogPosts() {
  const featured = getFeaturedBlogPost();
  return blogPosts.filter((p) => p.slug !== featured?.slug && isIndexableBlogPost(p));
}

export function getFeaturedBlogPosts(limit = 3) {
  const featured = getFeaturedBlogPost();
  const rest = blogPosts.filter((p) => p.slug !== featured?.slug && isIndexableBlogPost(p));
  return featured ? [featured, ...rest].slice(0, limit) : rest.slice(0, limit);
}

export function getRelatedBlogPosts(slug: string, limit = 3) {
  const current = getBlogPost(slug);
  if (!current) return [];

  const pool = blogPosts.filter((p) => p.slug !== slug && isIndexableBlogPost(p));
  const sameTag = pool.filter((p) => p.tag === current.tag);
  const others = pool.filter((p) => p.tag !== current.tag);
  return [...sameTag, ...others].slice(0, limit);
}

export function getBlogPostsBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((post): post is NonNullable<typeof post> => post != null);
}

export function getRelatedBlogPostsForProduct(relatedSlugs: string[], limit = 6) {
  const curated = getBlogPostsBySlugs(relatedSlugs);
  if (curated.length >= limit) return curated.slice(0, limit);

  const used = new Set(curated.map((p) => p.slug));
  const fill = blogPosts.filter((p) => !used.has(p.slug));
  return [...curated, ...fill].slice(0, limit);
}

export function getBlogTags() {
  return [...new Set(blogPosts.map((p) => p.tag))].sort((a, b) => a.localeCompare(b));
}

export {
  getEffectivePublishDate,
  getEffectiveReadMinutes,
  getEffectiveReadTime,
} from './blog/meta';
export { getBlogContextNote, getBlogEditorOutro } from './blog/context-notes';

export function getBlogPostTimestamp(date: string) {
  return new Date(date).getTime();
}

export function getBlogReadMinutes(readTime: string) {
  const match = readTime.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}
