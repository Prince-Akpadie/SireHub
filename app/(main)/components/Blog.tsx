'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FadeUp, FadeDown } from './Reveal';
import { urlFor } from '@/sanity/lib/image';
import { 
  FaCalendarAlt, 
  FaUser, 
  FaArrowRight,
  FaSearch,
  FaClock
} from 'react-icons/fa';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt: string;
  mainImage?: { asset: any; alt?: string };
  publishedAt: string;
  author?: string;
  category?: string;
  readTime?: string;
}

interface BlogProps {
  posts: Post[];
}

export default function Blog({ posts = [] }: BlogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract categories dynamically from the posts
  const categories = ['All', ...Array.from(new Set(posts.map(post => post.category).filter((c): c is string => typeof c === 'string')))];

  // Filter posts based on search and category
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = posts[0];

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section id="blog" className="relative w-full py-20 bg-[#F8FAFC]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] mb-4">
              Latest Insights & <span className="text-[#F59E0B]">Articles</span>
            </h2>
            <p className="text-[#4B5563] max-w-2xl mx-auto text-base md:text-lg">
              Stay updated with the latest trends in web development, design, and digital strategy.
            </p>
          </div>
        </FadeUp>

        {/* Search and Filter Bar */}
        <FadeUp>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
            <div className="relative w-full md:w-80">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#219BE4] transition-all text-sm bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(category as string)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-[#0A1A3F] text-white shadow-md'
                      : 'text-[#4B5563] bg-white border border-[#E2E8F0] hover:border-[#219BE4]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Featured Post */}
        {searchTerm === '' && selectedCategory === 'All' && featuredPost && (
          <FadeUp>
            <Link href={`/blog/${featuredPost.slug.current}`}>
              <div className="mb-12 relative rounded-2xl overflow-hidden group cursor-pointer h-[400px] md:h-[500px] shadow-lg">
                {featuredPost.mainImage ? (
                  <Image
                    src={urlFor(featuredPost.mainImage).width(1200).height(600).url()}
                    alt={featuredPost.mainImage.alt || featuredPost.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gray-900" />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A3F] via-[#0A1A3F]/60 to-transparent z-10" />
                
                <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-10">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 bg-[#F59E0B] text-white">
                    {featuredPost.category || 'Featured'}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-200 text-sm md:text-base mb-6 max-w-2xl line-clamp-2">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-gray-300 text-xs font-medium">
                    <span className="flex items-center gap-1.5">
                      <FaUser className="w-3 h-3" />
                      {featuredPost.author || 'SireHub'}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FaCalendarAlt className="w-3 h-3" />
                      {formatDate(featuredPost.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FaClock className="w-3 h-3" />
                      {featuredPost.readTime || '5 min read'}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </FadeUp>
        )}

        {/* Blog Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <FadeUp key={post._id} delay={index * 0.1}>
                <Link href={`/blog/${post.slug.current}`}>
                  <div className="group bg-white rounded-xl overflow-hidden border border-[#E2E8F0] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#219BE4]/40 flex flex-col h-full">
                    
                    <div className="relative h-48 bg-gray-100 overflow-hidden">
                      {post.mainImage ? (
                        <Image
                          src={urlFor(post.mainImage).width(600).height(400).url()}
                          alt={post.mainImage.alt || post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                      )}
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B]/10 text-[#F59E0B]">
                          {post.category || 'Article'}
                        </span>
                      </div>
                      
                      <h3 className="font-display text-xl font-bold text-[#0A1A3F] mb-2 line-clamp-2 transition-colors duration-200 group-hover:text-[#219BE4]">
                        {post.title}
                      </h3>
                      
                      <p className="text-[#64748B] text-sm mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-[#94A3B8] pt-4 border-t border-[#E2E8F0] mt-auto">
                        <span className="flex items-center gap-1.5">
                          <FaCalendarAlt className="w-3 h-3" />
                          {formatDate(post.publishedAt)}
                        </span>
                        <span className="text-[#219BE4] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                          Read <FaArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-[#E2E8F0]">
            <p className="text-[#64748B]">No articles found matching your criteria.</p>
          </div>
        )}

      </div>
    </section>
  );
}