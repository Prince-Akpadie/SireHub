export const dynamic = 'force-dynamic'

import { client } from '@/sanity/lib/client'
import { PROJECTS_QUERY } from '@/sanity/lib/queries'
import { groq } from 'next-sanity'
import Link from 'next/link'
import { FadeUp, FadeDown } from '../components/Reveal'
import Portfolio from '../components/Portfolio'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/Faq' // <-- Import the FAQ component

export const metadata = {
  title: 'Our Work | SireHub',
  description: "Explore real client projects, our personal builds, and working solutions we've created for businesses across Ghana.",
}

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

export default async function PortfolioPage() {
  let projects = []
  let reviews = []
  
  try {
    const [fetchedProjects, fetchedReviews] = await Promise.all([
      client.fetch(PROJECTS_QUERY),
      client.fetch(REVIEWS_QUERY)
    ])
    projects = fetchedProjects || []
    reviews = fetchedReviews || []
  } catch (error) {
    console.error('Failed to load data:', error)
  }

  return (
    <main className="w-full bg-white pt-24 pb-20">
      
      {/* 1. Hero Header */}


      {/* 2. Portfolio Grid */}
      <Portfolio projects={projects} />

      {/* 3. Testimonials  */}
      {reviews.length > 0 && (
        <Testimonials projects={reviews} />
      )}

      {/* 4. Final CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <FadeUp>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0A1A3F] mb-4">
            Want to be next?
          </h2>
          <p className="text-[#4B5563] mb-8 text-lg">
            Let's build something that grows your business.
          </p>
          <Link href="/contact">
            <button className="px-8 py-4 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white font-semibold rounded-sm hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all shadow-md">
              Start a Project
            </button>
          </Link>
        </FadeUp>
      </section>

      {/* 5. FAQ Section (Added below) */}
      <FAQ />

    </main>
  )
}
