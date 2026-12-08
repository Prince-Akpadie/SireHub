import React from "react";
import { FadeUp } from "../components/Reveal";
import Link from "next/link";

const services = [
  {
    name: "Look Professional",
    description:
      "Stop losing customers to outdated designs. We build fast, mobile-friendly websites that make your business look credible and trustworthy from the first click.",
  },
  {
    name: "Sell Online, Easily",
    description:
      "Turn visitors into paying customers. We build seamless online stores with secure checkout and payment integration, tailored to how your business actually sells.",
  },
  {
    name: "Save Time & Scale",
    description:
      "Stop doing everything manually. We create custom web apps and dashboards that automate your daily operations so you can focus on growing your business.",
  },
];

const Banner = () => {
  return (
    <FadeUp>
      <section className="relative w-full bg-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Curtain Fade: Starts solid blue (matching Hero), fades to transparent */}
        <div
          className="absolute top-0 left-0 right-0 h-64 pointer-events-none z-0"
          style={{
            background:
              'linear-gradient(180deg, #14306E 0%, rgba(20, 48, 110, 0.9) 20%, rgba(20, 48, 110, 0) 100%)',
          }}
        />

        {/* Content wrapper (z-10 sits on top of the fade) */}
        <div className="relative z-10 max-w-7xl mx-auto pt-16">
          
          {/* Headline */}
          <div className="text-center mb-6">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A3F] leading-tight">
              Grow your business <span className="text-[#219BE4]">online</span>
            </h2>
          </div>

          {/* Description */}
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-[#4B5563] text-base md:text-lg leading-relaxed">
              Whether you need to establish a professional presence, start selling products online, 
              or automate your daily operations, we build the digital tools that make it happen.
            </p>
          </div>

          {/* Three services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14">
            {services.map((service) => (
              <div
                key={service.name}
                className="group relative p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#5BB8F0] hover:shadow-xl hover:shadow-[#5BB8F0]/10 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top light-blue accent line that expands on hover */}
                <div className="absolute top-0 left-0 h-1 bg-[#219BE4] w-0 group-hover:w-full transition-all duration-300 rounded-t-2xl" />
                
                <h3 className="text-xl font-bold text-[#0A1A3F] mb-3 group-hover:text-[#219BE4] transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link href="/#works">
              <button className="px-8 py-3 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white rounded-sm font-medium hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#5BB8F0]/30 transform hover:-translate-y-0.5 cursor-pointer">
                See How We've Helped Others →
              </button>
            </Link>
          </div>
          
        </div>
      </section>
    </FadeUp>
  );
};

export default Banner;