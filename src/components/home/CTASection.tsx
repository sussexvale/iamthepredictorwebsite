"use client";

import Link from "next/link";
import ScrollAnimation from "@/components/ScrollAnimation";

export default function CTASection() {
  return (
    <section className="py-20 bg-background-alt relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary-accent/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-secondary-accent/5 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Start <span className="gradient-text">Winning</span>?
          </h2>
        </ScrollAnimation>

        <ScrollAnimation delay={0.1}>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Join thousands of members who trust my data-driven predictions.
            Get exclusive access to premium picks and detailed analysis.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/premium" className="btn-glow text-lg px-10 py-4">
              Become a Member
            </Link>
            <Link
              href="/contact"
              className="text-text-secondary hover:text-primary-accent transition-colors"
            >
              Have questions? Contact me →
            </Link>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.3}>
          <div className="mt-12 flex justify-center items-center gap-8 text-text-muted text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Full transparency</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Daily picks</span>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
