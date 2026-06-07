import React from "react";
import type { UseCaseProcessStep } from "@/lib/use-case-data";

interface UseCaseProcessProps {
  steps: UseCaseProcessStep[];
}

export default function UseCaseProcess({ steps }: UseCaseProcessProps) {
  return (
    <section className="py-16 md:py-20 bg-[#FAFAFA]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="accent-line mx-auto mb-4" />
          <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-[#011E53] mb-3">
            How It Works
          </h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm md:text-base">
            From training completion to verified credential - in minutes.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] md:left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-[#FF6E30] via-[#011E53]/20 to-[#FF6E30]/30" />

          {steps.map((s, i) => (
            <div
              key={i}
              className="flex items-start gap-5 mb-8 last:mb-0 relative"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {/* Step dot */}
              <div className="flex-shrink-0 relative z-10">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white border-2 border-[#FF6E30] flex items-center justify-center shadow-sm">
                  <span className="text-base md:text-lg font-bold text-[#FF6E30] font-inter">
                    {s.step}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="pt-2 md:pt-3">
                <h3 className="font-playfair text-base md:text-lg font-semibold text-[#011E53] mb-1">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
