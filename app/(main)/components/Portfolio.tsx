'use client';

import React, { useState } from 'react';
import { FadeUp, FadeDown } from '../components/Reveal';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/sanity/lib/image';

type ProjectType = 'client' | 'demo' | 'personal';

interface Project {
  _id: string;
  title: string;
  type: ProjectType;
  shortDescription: string;
  problem: string;
  approach: string;
  outcome: string;
  technologies: string[];
  mainImage?: {
    asset: any;
    alt?: string;
  };
  review?: {
    author: string;
    rating: number;
    text: string;
    googleLink: string;
  };
}

interface PortfolioProps {
  projects: Project[];
}

export default function Portfolio({ projects }: PortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectType>('client');

  // Group projects for rendering
  const clientProjects = projects.filter((p) => p.type === 'client');
  const solutionProjects = projects.filter((p) => p.type === 'demo');
  const personalProjects = projects.filter((p) => p.type === 'personal');

  const getTypeLabel = (type: ProjectType) => {
    switch (type) {
      case 'client': return 'Client Work';
      case 'personal': return 'Personal';
      case 'demo':
      default: return 'Solutions';
    }
  };

  const getTypeBadgeColor = (type: ProjectType) => {
    switch (type) {
      case 'client': return '#10B981';
      case 'personal': return '#6366F1';
      case 'demo':
      default: return '#219BE4';
    }
  };

  const getActiveProjects = () => {
    switch (activeCategory) {
      case 'client': return clientProjects;
      case 'personal': return personalProjects;
      case 'demo':
      default: return solutionProjects;
    }
  };

  const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
    <FadeUp delay={index * 0.1}>
      <div
        className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer rounded-xl border border-gray-100 relative"
        onClick={() => setSelectedProject(project)}
      >
        {/* Review Star Indicator on Card */}
        {project.review && (
          <div className="absolute top-3 right-3 z-30 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
            <span className="text-[#F59E0B] text-sm">★</span>
            <span className="text-[#0A1A3F] text-xs font-bold">{project.review.rating}.0</span>
          </div>
        )}

        <div className="relative h-56 overflow-hidden bg-gray-100">
          {project.mainImage ? (
            <Image
              src={urlFor(project.mainImage).width(600).height(400).url()}
              alt={project.mainImage.alt || project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
          )}
          <span
            className="absolute top-3 left-3 z-20 text-xs font-semibold text-white px-2.5 py-1 rounded-sm"
            style={{ backgroundColor: getTypeBadgeColor(project.type) }}
          >
            {getTypeLabel(project.type)}
          </span>
          <div className="absolute inset-0 bg-[#0A1A3F]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <span className="text-white text-sm font-semibold">View Details →</span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-display text-lg font-bold text-[#0A1A3F] mb-2 group-hover:text-[#219BE4] transition-colors">
            {project.title}
          </h3>
          <p className="text-[#64748B] text-sm leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </div>
      </div>
    </FadeUp>
  );

  return (
    <div id="projects" className="w-full px-4 sm:px-6 md:px-8 py-12 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <FadeDown>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] mb-4">
              Our Work
            </h2>
            <p className="text-[#4B5563] max-w-2xl mx-auto">
              Explore real client projects, our personal builds, and working solutions we've created.
            </p>
          </div>
        </FadeDown>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {(['client', 'demo', 'personal'] as ProjectType[]).map((type) => (
            <button
              key={type}
              onClick={() => setActiveCategory(type)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === type
                  ? 'bg-[#0A1A3F] text-white shadow-md'
                  : 'bg-white text-[#0A1A3F] border border-gray-200 hover:border-[#219BE4]'
              }`}
            >
              {getTypeLabel(type)}
            </button>
          ))}
        </div>

        {/* Active Category Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getActiveProjects().length > 0 ? (
            getActiveProjects().map((project, idx) => (
              <ProjectCard key={project._id} project={project} index={idx} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No projects found in this category yet. Check back soon!
            </div>
          )}
        </div>

        {/* --- PROJECT MODAL --- */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-[#0A1A3F]/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 p-6 flex justify-between items-start z-10">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0A1A3F]">
                    {selectedProject.title}
                  </h3>
                  <span
                    className="inline-block mt-2 text-xs font-semibold text-white px-3 py-1 rounded-full"
                    style={{ backgroundColor: getTypeBadgeColor(selectedProject.type) }}
                  >
                    {getTypeLabel(selectedProject.type)}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-[#219BE4] text-2xl cursor-pointer p-2"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <p className="text-[#4B5563] leading-relaxed text-lg">
                      {selectedProject.shortDescription}
                    </p>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-bold text-[#0A1A3F] mb-1">The Problem</h4>
                      <p className="text-sm text-[#64748B]">{selectedProject.problem}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0A1A3F] mb-1">Our Approach</h4>
                      <p className="text-sm text-[#64748B]">{selectedProject.approach}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0A1A3F] mb-1">The Outcome</h4>
                      <p className="text-sm text-[#64748B]">{selectedProject.outcome}</p>
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="border-t border-gray-100 pt-6">
                  <h4 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies?.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-sm font-medium text-[#219BE4] bg-[#219BE4]/10 px-3 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* --- NEW: CLIENT REVIEW SECTION --- */}
                {selectedProject.review && (
                  <div className="border-t border-gray-100 pt-6 mt-6">
                    <h4 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">Client Feedback</h4>
                    <div className="bg-[#F8FAFC] p-5 rounded-xl border border-[#E2E8F0]">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < (selectedProject.review?.rating || 5) ? "text-[#F59E0B] text-lg" : "text-gray-300 text-lg"}>★</span>
                        ))}
                      </div>
                      <p className="text-[#4B5563] italic text-sm md:text-base mb-4">
                        &quot;{selectedProject.review.text}&quot;
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-[#0A1A3F] text-sm">
                          — {selectedProject.review.author}
                        </p>
                        {selectedProject.review.googleLink && (
                          <a 
                            href={selectedProject.review.googleLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-[#219BE4] hover:underline flex items-center gap-1"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"/></svg>
                            Verify on Google
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="border-t border-gray-100 pt-6 mt-6 flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="flex-1">
                    <button className="w-full px-6 py-3 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white font-semibold rounded-sm hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all">
                      Discuss a Similar Project
                    </button>
                  </Link>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-6 py-3 border border-gray-300 text-gray-500 font-medium rounded-sm hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}