import React from 'react';
import {
  FadeUp,
} from '../components/Reveal';

const Myprocess = () => {
  const process = [
    {
      id: 1,
      title: "Discovery & Scope",
      description:
        "You start with a short conversation about what you actually need. We ask questions, look at what you currently have, and agree on a written scope and a fixed starting price before any work begins.",
      color: "violet",
    },
    {
      id: 2,
      title: "Design & Plan",
      description:
        "You see the structure before code is written: page layouts, the user flow, and the technical approach. Your revisions happen here — not after launch, when they're expensive to make.",
      color: "pink",
    },
    {
      id: 3,
      title: "Build & Integrate",
      description:
        "We build your site or app in stages, sharing progress as it goes. Your payment integration, contact forms, and any existing tools you use are wired in before handover.",
      color: "cyan",
    },
    {
      id: 4,
      title: "Launch & Support",
      description:
        "We deploy, test on your real devices, and fix anything broken before you share the link. After launch, we stay reachable for your questions and fixes — not for features that were never in scope.",
      color: "amber",
    }
  ];

  const getStepColor = (color: string) => {
    switch (color) {
      case 'violet':
        return '#5B3AEE';
      case 'pink':
        return '#F39F5F';
      case 'cyan':
        return '#219BE4';
      case 'amber':
        return '#F39F5F';
      default:
        return '#5B3AEE';
    }
  };

  return (
    <div className="relative w-full px-4 sm:px-6 md:px-8 pt-16 pb-32 bg-[#F8FAFC] overflow-hidden">
      
      {/* Bottom Curtain Blend: Fades from transparent to dark blue */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(20, 48, 110, 0) 0%, rgba(20, 48, 110, 0.8) 60%, #14306E 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1A3F] mb-3">
              How we{" "}
              <span className="text-[#219BE4]">work</span>
            </h2>
            <p className="text-[#666666] max-w-2xl mx-auto">
              Four steps, agreed before work starts — no surprises on either side.
            </p>
          </div>
        </FadeUp>

        <FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {process.map((step, index) => (
              <div
                key={step.id}
                className="group relative bg-white rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-100 hover:border-[#F59E0B]/30"
              >
                {/* Step number */}
                <div
                  className="text-5xl font-bold mb-3 font-display"
                  style={{ color: getStepColor(step.color), opacity: 0.15 }}
                >
                  {String(step.id).padStart(2, '0')}
                </div>

                {/* Timeline connector line (except last item) */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/3 -right-4 w-8 h-0.5 bg-linear-to-r from-[#5B3AEE]/30 to-[#F39F5F]/30">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 rounded-full bg-[#F59E0B]" />
                  </div>
                )}

                <div className="flex flex-col text-left">
                  <h3 className="text-lg md:text-xl font-bold text-[#0A1A3F] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[#666666] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Honest footer badges */}
        <FadeUp>
          <div className="text-center mt-20 pt-8 border-t border-white/20">
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-white">Written scope before work starts</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-white">Fixed starting price</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-white">Revisions included</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-white">Direct communication with the developer</span>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
};

export default Myprocess;