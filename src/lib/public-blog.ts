import type { BlogPost as DbBlogPost } from "@/generated/prisma";
import type { BlogCategory, BlogPost } from "@/types";
import {
  blogPosts as samplePosts,
  getBlogPostBySlug as getSamplePostBySlug,
} from "@/content/blog";
import { images } from "@/content/images";
import {
  getBlogPostBySlug as getDbBlogPostBySlug,
  getPublishedBlogPosts,
  getUnpublishedBlogSlugs,
} from "@/lib/cms";

const categories: BlogCategory[] = [
  "news",
  "programs",
  "impact",
  "events",
  "resources",
];

/** Older posts may have a category typed by hand, such as "News". */
function asCategory(value: string): BlogCategory {
  const key = value.trim().toLowerCase();
  return categories.find((category) => category === key) ?? "news";
}

function isSample(post: DbBlogPost): boolean {
  return (
    getSamplePostBySlug(post.slug) !== undefined ||
    /\((sample|illustrative) content/i.test(post.content)
  );
}

function mapDbPostToPublic(post: DbBlogPost): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content
      .split(/\r?\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    category: asCategory(post.category),
    publishedAt: (post.publishedAt ?? post.createdAt)
      .toISOString()
      .slice(0, 10),
    author: post.author,
    imageUrl: post.imageUrl || images.blog.default,
    featured: post.featured,
    isIllustrative: isSample(post),
  };
}

function newestFirst(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Posts from the admin, or the sample posts while the admin has none. */
export async function getPublicBlogPosts(): Promise<BlogPost[]> {
  const dbPosts = await getPublishedBlogPosts();
  return dbPosts.length > 0 ? dbPosts.map(mapDbPostToPublic) : samplePosts;
}

/** Admin posts first, then sample posts that the admin has not replaced or hidden. */
async function getPostsWithSamples(): Promise<BlogPost[]> {
  const [dbPosts, hiddenSlugs] = await Promise.all([
    getPublishedBlogPosts(),
    getUnpublishedBlogSlugs(),
  ]);
  const taken = new Set([...dbPosts.map((post) => post.slug), ...hiddenSlugs]);
  return [
    ...newestFirst(dbPosts.map(mapDbPostToPublic)),
    ...newestFirst(samplePosts.filter((post) => !taken.has(post.slug))),
  ];
}

export async function getPublicLatestPosts(limit = 3): Promise<BlogPost[]> {
  return (await getPostsWithSamples()).slice(0, limit);
}

export async function getPublicBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const dbPost = await getDbBlogPostBySlug(slug);
  if (dbPost) return mapDbPostToPublic(dbPost);

  const sample = getSamplePostBySlug(slug);
  if (!sample) return undefined;

  // A draft or archived post in the admin hides the sample with the same slug.
  const hiddenSlugs = await getUnpublishedBlogSlugs();
  return hiddenSlugs.includes(slug) ? undefined : sample;
}

export async function getPublicRelatedPosts(
  post: BlogPost,
  limit = 3
): Promise<BlogPost[]> {
  return (await getPostsWithSamples())
    .filter(
      (other) => other.slug !== post.slug && other.category === post.category
    )
    .slice(0, limit);
}
