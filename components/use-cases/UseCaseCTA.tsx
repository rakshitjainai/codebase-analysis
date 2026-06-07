import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoveRight, Sparkles } from "lucide-react";

interface UseCaseCTAProps {
  heading: string;
  description: string;
}

export default function UseCaseCTA({ heading, description }: UseCaseCTAProps) {
  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0 animate-gradient-shift"
        style={{
          backgroundColor: "#071f4b",
        }}
      />
      {/* Noise */}
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="container-custom relative z-10 text-center">
        <Sparkles className="w-8 h-8 text-white/40 mx-auto mb-4" />
        <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 max-w-2xl mx-auto">
          {heading}
        </h2>
        <p className="text-white/70 max-w-xl mx-auto text-sm md:text-base mb-8 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="https://cal.com/vraj-certopus/30min">
            <Button variant="default" size="lg" className="text-base px-8">
              Schedule a Demo
              <MoveRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="https://app.certopus.com/signup">
            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 border-white/30 text-white hover:bg-white/10"
            >
              Start Free Trial
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
