'use client'
import React from 'react'
import { FadeUp } from '../components/Reveal'
import Link from 'next/link'

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Website Development",
      features: [
        "Business and corporate websites",
        "Personal and professional portfolios",
        "Landing pages",
        "Hotel and hospitality websites",
        "School and institutional websites",
        "Restaurant websites"
      ],
      color: "#5BB8F0", // Bright light blue
      link: "/contact",
      cta: "Discuss a Website",
      bgImage: "/service1.jpg",
    },
    {
      id: 2,
      title: "E-commerce Development",
      features: [
        "Online stores",
        "Fashion and clothing stores",
        "Electronics and retail stores",
        "Product and inventory management",
        "Shopping carts and checkout systems",
        "Payment gateway integration"
      ],
      color: "#219BE4", // Base light blue
      link: "/contact",
      cta: "Discuss a Store",
      bgImage: "/service2.jpeg",
    },
    {
      id: 3,
      title: "Web Application Development",
      features: [
        "Business management systems",
        "School management systems",
        "Booking and reservation platforms",
        "Customer portals",
        "Admin dashboards",
        "SaaS platforms"
      ],
      color: "#5BB8F0",
      link: "/contact",
      cta: "Discuss an App",
      bgImage: "/service3.jpg",
    },
    {
      id: 4,
      title: "Custom Software Development",
      features: [
        "Tailored business software",
        "Workflow automation systems",
        "Database-driven applications",
        "Business process digitization",
        "Third-party API integrations",
        "Custom internal management tools"
      ],
      color: "#219BE4",
      link: "/contact",
      cta: "Discuss Software",
      bgImage: "/service4.png", // Add a new image or remove bgImage entirely
    },
    {
      id: 5,
      title: "UI/UX Design",
      features: [
        "Website and application interface design",
        "User experience optimization",
        "Responsive interface design",
        "Wireframing and prototyping",
        "Dashboard design",
        "Design systems"
      ],
      color: "#5BB8F0",
      link: "/contact",
      cta: "Discuss Design",
      bgImage: "/service5.png",
    },
    {
      id: 6,
      title: "Website Maintenance & Support",
      features: [
        "Website updates and improvements",
        "Bug fixes and troubleshooting",
        "Performance optimization",
        "Security and maintenance updates",
        "Hosting and deployment support",
        "Technical consultation"
      ],
      color: "#219BE4",
      link: "/contact",
      cta: "Get Support",
      bgImage: "/service6.jpeg",
    },
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] mb-4">
              Our <span className="text-[#219BE4]">Services</span>
            </h2>
            <p className="text-[#4B5563] text-base md:text-lg max-w-2xl mx-auto">
              Comprehensive digital solutions designed to help your business grow, streamline operations, and stand out online.
            </p>
          </div>
        </FadeUp>

        {/* Services Grid — 6 items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <FadeUp key={service.id} delay={0.1 * (index % 3)}>
              <div
                className="group relative bg-cover bg-center rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col"
                style={{ backgroundImage: `url('${service.bgImage}')` }}
              >
                {/* Dark blue overlay to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A3F]/95 via-[#0A1A3F]/80 to-[#0A1A3F]/60 transition-all duration-300 group-hover:from-[#0A1A3F] group-hover:to-[#0A1A3F]/80" />

                <div className="relative z-10 p-8 flex flex-col h-full min-h-[380px]">
                  
                  {/* Top Accent Bar */}
                  <div
                    className="w-12 h-1.5 mb-5 rounded-full"
                    style={{ backgroundColor: service.color }}
                  />

                  <h3 className="font-display text-2xl font-bold text-white mb-4">
                    {service.title}
                  </h3>

                  {/* Features List */}
                  <ul className="flex flex-col gap-2 mb-8 flex-1">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-300">
                        <span className="mr-2 mt-0.5 text-[#5BB8F0]">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link href={service.link} className="mt-auto">
                    <button
                      className="w-full px-5 py-3 flex items-center justify-center font-semibold rounded-sm transition-all duration-300 hover:scale-[1.02] backdrop-blur-lg border-1 border-[#5BB8F0] text-[#5BB8F0] hover:bg-[#5BB8F0] hover:text-[#0A1A3F] cursor-pointer"
                    >
                      {service.cta}
                      <svg
                        className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Bottom CTA */}
       
<FadeUp>
  <div className="text-center my-12 md:my-16">
    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] mb-4">
       Need something specific?
    </h2>
    <p className="text-[#4B5563] text-base md:text-lg max-w-2xl mx-4 md:mx-auto mb-6">
                    If your project doesn&apos;t fit one of the categories above, tell us what you need. We build custom solutions from the ground up.
    </p>
       <Link href="/contact">
              <button className="px-8 py-3 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white rounded-sm font-medium hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#5BB8F0]/30 transform hover:-translate-y-0.5 cursor-pointer">
                Start a Conversation →
              </button>
            </Link>
  </div>
</FadeUp>
      </div>
<div className="w-full h-px bg-[#4B5563] my-2" />
    </section>
  )
}

export default Services