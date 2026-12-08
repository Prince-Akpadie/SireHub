import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { groq } from 'next-sanity'
import Image from 'next/image'
import Link from 'next/link'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import { FaArrowLeft, FaCalendarAlt, FaUser, FaClock } from 'react-icons/fa'

const POST_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id, title, slug, excerpt, mainImage { asset, alt },
    publishedAt, author, category, readTime, body
  }
`

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  let post = null
  try {
    post = await client.fetch(POST_QUERY, { slug })
  } catch (error) {
    console.error('Sanity fetch failed:', error)
    // Return a friendly error page instead of crashing
    return (
      <main className="pt-32 pb-20 bg-white text-center">
        <h1 className="text-2xl font-bold text-[#0A1A3F] mb-4">Could not load this article</h1>
        <p className="text-[#64748B] mb-6">Please check your connection and try again.</p>
        <Link href="/blog" className="text-[#219BE4] hover:underline">
          ← Back to blog
        </Link>
      </main>
    )
  }

  if (!post) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  }

  return (
    <main className="pt-28 pb-20 bg-white">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#219BE4] hover:underline mb-8">
          <FaArrowLeft /> Back to articles
        </Link>

        <div className="mb-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 bg-[#F59E0B] text-white">
            {post.category || 'Article'}
          </span>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#64748B] pb-6 border-b border-[#E2E8F0]">
            <span className="flex items-center gap-2"><FaUser /> {post.author || 'SireHub'}</span>
            <span className="flex items-center gap-2"><FaCalendarAlt /> {formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-2"><FaClock /> {post.readTime || '5 min read'}</span>
          </div>
        </div>

        {post.mainImage && (
          <div className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-10 shadow-lg">
            <Image
              src={urlFor(post.mainImage).width(1200).height(600).url()}
              alt={post.mainImage.alt || post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="prose prose-lg prose-blue max-w-none text-[#4B5563] leading-relaxed">
          {post.body ? (
            <PortableText 
              value={post.body} 
              components={{
                block: {
                  h1: ({children}) => <h1 className="font-display text-3xl font-bold text-[#0A1A3F] mt-10 mb-4">{children}</h1>,
                  h2: ({children}) => <h2 className="font-display text-2xl font-bold text-[#0A1A3F] mt-10 mb-4">{children}</h2>,
                  h3: ({children}) => <h3 className="font-display text-xl font-bold text-[#0A1A3F] mt-8 mb-3">{children}</h3>,
                  normal: ({children}) => <p className="mb-6 text-[#4B5563]">{children}</p>,
                },
                list: {
                  bullet: ({children}) => <ul className="list-disc pl-6 mb-6 space-y-2 text-[#4B5563]">{children}</ul>,
                },
                marks: {
                  link: ({children, value}) => {
                    const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined
                    return (
                      <a href={value.href} rel={rel} className="text-[#219BE4] hover:underline font-semibold">
                        {children}
                      </a>
                    )
                  },
                },
              }}
            />
          ) : (
            <p>{post.excerpt}</p>
          )}
        </div>

        <div className="mt-16 p-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl text-center">
          <h3 className="font-display text-2xl font-bold text-[#0A1A3F] mb-3">Need Our Services for your business?</h3>
          <p className="text-[#4B5563] mb-6">We build modern, high-converting software for businesses in Ghana.</p>
          <Link href="/contact">
            <button className="px-8 py-3 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white font-semibold rounded-sm hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all shadow-md">
              Get a Free Quote
            </button>
          </Link>
        </div>

      </article>
    </main>
  )
}