import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { AMOUNT_PAGES } from "@/lib/tedori";
import { CERTS } from "@/lib/shikaku";

export const dynamic = "force-static";

const BASE_URL = "https://genba-tensyoku.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${BASE_URL}/blog/${post.category}/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  const categories: MetadataRoute.Sitemap = (
    ["factory", "construction", "civil", "driver", "market"] as const
  ).map((cat) => ({
    url: `${BASE_URL}/categories/${cat}`,
  }));

  return [
    { url: BASE_URL },
    { url: `${BASE_URL}/blog` },
    { url: `${BASE_URL}/shikaku` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/privacy` },
    { url: `${BASE_URL}/ad-policy` },
    ...CERTS.map((c) => ({ url: `${BASE_URL}/shikaku/${c.slug}` })),
    { url: `${BASE_URL}/nenshu` },
    { url: `${BASE_URL}/rirekisho` },
    { url: `${BASE_URL}/tedori` },
    { url: `${BASE_URL}/tedori/hitorioyakata` },
    ...AMOUNT_PAGES.map((n) => ({ url: `${BASE_URL}/tedori/nikkyu-${n}` })),
    ...categories,
    ...posts,
  ];
}
