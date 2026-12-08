import { client } from '@/sanity/lib/client'
import { groq } from 'next-sanity'
import Blog from './Blog'

const POSTS_QUERY = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage { asset, alt },
    publishedAt,
    author,
    category,
    readTime
  }
`

export default async function BlogServer() {
  try {
    const posts = await client.fetch(POSTS_QUERY)
    // Pass posts safely, defaulting to empty array if null
    return <Blog posts={posts || []} />
  } catch (error) {
    console.error('Failed to fetch posts from Sanity:', error)
    return <Blog posts={[]} />
  }
}