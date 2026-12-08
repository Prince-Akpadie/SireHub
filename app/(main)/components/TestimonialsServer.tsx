import { client } from '@/sanity/lib/client'
import { groq } from 'next-sanity'
import Testimonials from './Testimonials'

// Query only projects that actually have a review attached
const REVIEWS_QUERY = groq`
  *[_type == "project" && defined(review.text)] | order(_createdAt desc) {
    _id,
    title,
    review {
      author,
      rating,
      text,
      googleLink
    }
  }
`

export default async function TestimonialsServer() {
  let projectsWithReviews = []
  
  try {
    projectsWithReviews = await client.fetch(REVIEWS_QUERY)
  } catch (error) {
    console.error('Failed to fetch reviews for :', error)
  }

  // Don't render anything if there are no reviews
  if (!projectsWithReviews || projectsWithReviews.length === 0) {
    return null
  }

  return <Testimonials projects={projectsWithReviews} />
}