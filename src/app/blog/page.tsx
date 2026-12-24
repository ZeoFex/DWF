import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/content";
import { getPublicBlogPosts } from "@/lib/public-blog";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Blog & News",
  description:
    "Read stories, program updates, impact highlights, and news from Dr. Wynette's Foundation in Ghana.",
  openGraph: {
    title: "Blog & News | Dr. Wynette's Foundation",
    description:
      "Featured articles, program updates, and impact stories from Dr. Wynette's Foundation.",
    url: `${siteUrl}/blog`,
    images: [{ url: images.blog.default, width: 1200, height: 630 }],
  },
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPublicBlogPosts();

  return (
    <>
      <PageHero
        title="Blog & News"
        description="Stories, program updates and articles on girls' health, wellness and careers in Ghana."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        backgroundImage={images.blog.default}
      />
      <BlogExplorer posts={posts} />
    </>
  );
}
