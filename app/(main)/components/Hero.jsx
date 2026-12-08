'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FadeUp, FadeLeft } from '../components/Reveal';

const colors = {
  bg: '#FFFFFF',
  primary: '#17012C',
  primaryLight: '#5B3AEE',
  accent: '#F39F5F',
  accentHover: '#E8893E',
  blue: '#219BE4',
  blueBright: '#5BB8F0',
  textDark: '#333333',
  textMuted: '#666666'
}

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      headline: "Websites and web applications built for business.",
      description:
        "We help you establish a strong online presence, sell products seamlessly, and streamline daily operations.",
      ctaText: "Discuss Your Project",
      ctaLink: "/contact",
      secondaryCta: "Explore Our Work",
      secondaryLink: "/#works",
    },
    {
      headline: "Clear scope. Honest timelines. Real deliverables.",
      description:
        "We start with a conversation, provide a written scope, and deliver exactly what we promise.",
      ctaText: "Start a Conversation",
      ctaLink: "/contact",
      secondaryCta: "See How It Works",
      secondaryLink: "/#process",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[currentSlide];

  return (
    <section
      id="home"
      className="relative min-h-[100vh] md:min-h-[120vh] flex items-start md:items-center overflow-hidden"
    >
      {/* Dark blue gradient base — matches navbar, blends into next section */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0A1A3F 0%, #0D2358 35%, #14306E 100%)',
        }}
      />

      {/* Subtle light-blue radial glow for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 70% 20%, rgba(91,184,240,0.22) 0%, transparent 60%)',
        }}
      />

      {/* Curtain blend — ends exactly at #14306E with NO white */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(91,184,240,0.15) 40%, #14306E 100%)',
        }}
      />

      {/* 
        Content Container 
        Mobile: Heavy top padding (pt-40) to push the headline down.
        Desktop: Normal padding (md:pt-24) and centered by the section.
      */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 pt-40 pb-16 md:pt-24 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <FadeLeft key={currentSlide}>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              
              {/* Headline — Takes full width, big focus */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-white w-70%">
                {current.headline}
              </h1>

              {/* Description — Constrained width */}
              <p className="text-base sm:text-lg leading-relaxed mt-6 text-gray-200 max-w-md lg:max-w-lg mx-auto lg:mx-0">
                {current.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5 mt-8 w-full">
                <FadeUp>
                  <Link href={current.ctaLink}>
                    <button className="px-7 py-3 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white rounded-sm font-medium hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#5BB8F0]/30 transform hover:-translate-y-0.5 cursor-pointer">
                      {current.ctaText}
                    </button>
                  </Link>
                </FadeUp>
              </div>

            </div>
          </FadeLeft>

          {/* Right Column: Image */}
          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] flex items-center justify-center mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-[#5BB8F0]/20 blur-[100px] rounded-full transform scale-75" />
            
            <Image
              src="/homeimg.png"
              alt="SireHub Web Design Showcase"
              fill
              priority
              className="object-contain object-center drop-shadow-2xl animate-float"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide ? 'w-8 h-2' : 'w-2 h-2'
            }`}
            style={{
              background:
                index === currentSlide
                  ? colors.blue
                  : 'rgba(255,255,255,0.5)',
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;