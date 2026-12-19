import { getAllPosts, CATEGORY_LABELS } from '../../lib/blog'
import HomeClient, { type HomeBlogPost } from './HomeClient'
import { businessSchema } from '../../lib/business-schema'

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
  // The business entity, with every city JB serves, lives on the homepage
  const schema = { '@context': 'https://schema.org', ...businessSchema() }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HomeClient blogPosts={blogPosts} />
    </>
  )
}
