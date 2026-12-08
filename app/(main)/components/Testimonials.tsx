'use client'

import React, { useRef } from 'react'
import { FadeUp, FadeDown } from '../components/Reveal'

interface ProjectWithReview {
  _id: string
  title: string
  review?: {
    author: string
    rating: number
    text: string
    googleLink: string
  }
}

export default function Testimonials({ projects = [] }: { projects: ProjectWithReview[] }) {
      const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef
      const scrollAmount = 380
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Centered Header */}
        <FadeDown>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] mb-4">
              What our clients say
            </h2>
            
            {/* Google Trust Badge (Gold) */}
            <div className="flex items-center justify-center gap-2 text-sm text-[#64748B]">
              <span className="font-bold text-[#0A1A3F] text-lg">5.0</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#F59E0B] text-lg">★</span>
                ))}
              </div>
              <span className="mx-1">|</span>
              <svg className="w-4 h-4 text-[#4285F4]" viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"/></svg>
              <span className="font-medium">Google Reviews</span>
            </div>
          </div>
        </FadeDown>

        {/* Main Layout: Split View */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Title & Controls */}
          <div className="w-full lg:w-1/4 flex flex-col justify-between h-full min-h-[300px] lg:min-h-[400px] shrink-0">
            <FadeUp>
              <div className="mb-8">
                {/* Gold Quote Icon */}
                <svg className="w-12 h-12 text-[#F59E0B] mb-6 opacity-80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <h3 className="font-display text-2xl font-bold text-[#0A1A3F] leading-tight">
                  What our<br />customers are<br />saying
                </h3>
              </div>
            </FadeUp>

            {/* Minimal Controls */}
            <div className="flex items-center gap-4 mt-auto">
              <button 
                onClick={() => scroll('left')}
                className="text-gray-400 hover:text-[#0A1A3F] transition-colors cursor-pointer"
                aria-label="Previous"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              
              <div className="flex-1 h-[1px] bg-gray-200 relative">
                <div className="absolute top-0 left-0 w-1/3 h-full bg-[#F59E0B]" />
              </div>

              <button 
                onClick={() => scroll('right')}
                className="text-gray-400 hover:text-[#0A1A3F] transition-colors cursor-pointer"
                aria-label="Next"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>

          {/* Right Column: Scrolling Cards */}
        <div className="w-full lg:w-3/4">
  <FadeUp delay={0.2}>
    <div 
      ref={scrollRef}
      className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 scrollbar-hide"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {projects.map((project) => (
        <div 
          key={project._id} 
          className="snap-start shrink-0 w-[85vw] sm:w-[340px] bg-white border border-[#E2E8F0] p-8 rounded-sm shadow-sm flex flex-col justify-between hover:border-[#F59E0B] transition-colors"
        >
          <div>
            <p className="text-[#64748B] text-sm leading-relaxed mb-8">
              {project.review?.text}
            </p>
          </div>

          <div>
            {/* Gold Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < (project.review?.rating || 5) ? "text-[#F59E0B] text-sm" : "text-gray-200 text-sm"}>★</span>
              ))}
            </div>

            {/* Author Info & Verify (Horizontal) */}
            <div className="flex flex-row items-center justify-between w-full">
              
              {/* Left Side: Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center font-bold text-sm shrink-0">
                  {project.review?.author?.charAt(0) || 'C'}
                </div>
                <div>
                  <p className="font-bold text-[#0A1A3F] text-sm">
                    {project.review?.author}
                  </p>
                  <p className="text-xs text-[#94A3B8]">
                    {project.title}
                  </p>
                </div>
              </div>

              {/* Right Side: Verify Link */}
              {project.review?.googleLink && (
                <a 
                  href={project.review.googleLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#4285F4] hover:underline shrink-0"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"/></svg>
                  Verify
                </a>
              )}
              
            </div>
          </div>
        </div>
      ))}
    </div>
  </FadeUp>
</div>

        </div>
      </div>
    </section>
  )
}