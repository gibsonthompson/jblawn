import { getAllPosts, CATEGORY_LABELS } from '../../lib/blog'
import HomeClient, { type HomeBlogPost } from './HomeClient'

// Rebuild hourly so the blog section picks up new posts
export const revalidate = 3600

export default async function HomePage() {
  const posts = await getAllPosts()
  const blogPosts: HomeBlogPost[] = posts.slice(0, 3).map((post) => ({
    href: `/blog/${post.slug}`,
    category: CATEGORY_LABELS[post.category] || post.category,
    image: post.featured_image,
    title: post.title,
    excerpt: post.excerpt,
  }))
  return <HomeClient blogPosts={blogPosts} />
}
