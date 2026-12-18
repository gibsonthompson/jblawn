import { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { getPostBySlug, getPostSlugs, getRedirect, extractFaqs } from '../../../../lib/blog'
import BlogPostClient from './BlogPostClient'

export const revalidate = 3600

const BASE_URL = 'https://www.jblawncareandhauling.com'

export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  if (!post) return {}
  const url = `${BASE_URL}/blog/${post.slug}`
  const image = post.featured_image ? `${BASE_URL}${post.featured_image}` : undefined
  return {
    // Short suffix so the post's own title is what shows in Google.
    title: `${post.title} | JB Lawn Care & Hauling`,
    description: post.meta_description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.meta_description,
      siteName: 'JB Lawn Care & Hauling',
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [post.author],
      ...(image ? { images: [{ url: image, alt: post.title }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: post.title, description: post.meta_description, ...(image ? { images: [image] } : {}) },
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  if (!post) {
    // A post merged into another forwards to it permanently.
    // A to_slug starting with "/" is a full site path (e.g. /areas/oakland).
    const to = await getRedirect(params.slug)
    if (to && to !== params.slug) {
      permanentRedirect(to.startsWith('/') ? to : `/blog/${to}`)
    }
    notFound()
  }

  const url = `${BASE_URL}/blog/${post.slug}`
  const faqs = extractFaqs(post.content)
  const isPerson = post.author === 'Jose Bejines'
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.meta_description,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        wordCount: post.word_count || undefined,
        image: post.featured_image ? `${BASE_URL}${post.featured_image}` : undefined,
        url,
        mainEntityOfPage: url,
        author: isPerson
          ? { '@type': 'Person', name: post.author, jobTitle: 'Owner', url: `${BASE_URL}/about`, worksFor: { '@id': `${BASE_URL}/#business` } }
          : { '@type': 'Organization', name: 'JB Lawn Care & Hauling', url: BASE_URL },
        publisher: { '@id': `${BASE_URL}/#business` },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${BASE_URL}/#business`,
        name: 'JB Lawn Care & Hauling',
        url: BASE_URL,
        telephone: '+1-341-260-0331',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      ...(faqs.length
        ? [{
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }]
        : []),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BlogPostClient post={post} />
    </>
  )
}
