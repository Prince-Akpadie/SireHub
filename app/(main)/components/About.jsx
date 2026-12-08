'use client';
import React from 'react';
import { FadeUp, FadeLeft, FadeRight } from '../components/Reveal';
import Link from 'next/link';
import Image from 'next/image';

const focusAreas = [
  {
    name: 'Business Websites',
    description: 'Credible, mobile-friendly sites that represent your business online.',
    color: '#F39F5F',
  },
  {
    name: 'E-Commerce',
    description: 'Online stores built around how you actually sell and fulfill orders.',
    color: '#5B3AEE',
  },
  {
    name: 'Custom Web Applications',
    description: 'Booking systems, dashboards, and internal tools tailored to your workflow.',
    color: '#219BE6',
  },
];

const howWeWork = [
  'Every project starts with a short conversation about what you actually need.',
  'You get a written scope and a fixed starting price before any work begins.',
  'You talk directly to the person building your project — no account managers.',
  'Revisions are included; we don\u2019t disappear after launch.',
];

const About = () => {
  return (
    <div id="about" className="w-full px-4 sm:px-6 md:px-8 py-20 md:py-28 bg-linear-to-b from-white to-[#f8f9fa]">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <FadeUp>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F39F5F]/10 mb-4">
              <span className="text-[#F39F5F] text-sm font-semibold tracking-wide">
                Accra, Ghana
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#17012C] mb-4 leading-tight">
              Who we are
            </h2>
            <p className="text-base md:text-lg text-[#666666] max-w-2xl mx-auto">
              A web development business focused on building useful, honest
              digital products for companies that need them.
            </p>
          </div>
        </FadeUp>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Left Column - Story */}
          <FadeLeft>
            <div className="lg:w-1/2">
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8 shadow-xl">
                <Image
                  src="/about-hero.jpg"
                  alt="SireHub workspace"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-[#17012C]/40 to-transparent" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-[#17012C] mb-4">
                What SireHub actually does
              </h3>

              <p className="text-[#555555] leading-relaxed mb-4">
                SireHub is a web development business based in Accra. We build
                websites that give businesses a credible online presence,
                e-commerce stores that let them sell online, and custom web
                applications that replace manual processes with tools built for
                how the business actually runs.
              </p>

              <p className="text-[#555555] leading-relaxed mb-6">
                We focus on a small number of things and do them properly,
                instead of pretending to offer everything. If a project isn&apos;t
                something we can deliver well, we&apos;ll tell you — and point you
                to someone who can.
              </p>

              {/* How we work */}
              <h4 className="font-bold text-lg text-[#17012C] mb-4">
                How we work
              </h4>
              <ul className="space-y-3 mb-6">
                {howWeWork.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: '#F39F5F' }}
                    />
                    <span className="text-sm text-[#555555] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeLeft>

          {/* Right Column - Focus Areas & CTA */}
          <FadeRight>
            <div className="lg:w-1/2">

              {/* Focus Areas Card */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8">
                <h4 className="font-bold text-xl text-[#17012C] mb-6">
                  What we focus on
                </h4>
                <div className="space-y-5">
                  {focusAreas.map((area, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: area.color }}
                      />
                      <div>
                        <div className="font-semibold text-[#17012C] text-sm">
                          {area.name}
                        </div>
                        <p className="text-sm text-[#666666] leading-relaxed mt-1">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Principles Card */}
              <div className="bg-linear-to-br from-[#17012C] to-[#2A0A4A] rounded-2xl p-6 md:p-8 mb-8 text-white">
                <h4 className="font-bold text-xl mb-4">
                  What you can expect from us
                </h4>
                <div className="space-y-3">
                  {[
                    'A written scope before any work starts',
                    'A fixed starting price you can budget around',
                    'Direct communication with the person doing the work',
                    'Honest answers about timelines and limitations',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-[#F39F5F] text-sm mt-0.5">—</span>
                      <span className="text-sm text-gray-200 leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center">
                <Link href="/contact">
                  <button className="w-full px-8 py-4 bg-[#F39F5F] text-white font-bold rounded-xl hover:bg-[#E8893E] transition-all duration-300 hover:scale-105 hover:shadow-xl">
                    Discuss Your Project
                  </button>
                </Link>
                <p className="text-xs text-[#999999] mt-4">
                  Based in Accra · Working with businesses in Ghana and beyond
                </p>
              </div>
            </div>
          </FadeRight>
        </div>

      </div>
    </div>
  );
};

export default About;