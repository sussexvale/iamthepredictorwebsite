"use client";

import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollAnimation from "@/components/ScrollAnimation";

const stats = [
  { end: 85, suffix: "%", label: "Win Rate" },
  { end: 500, suffix: "+", label: "Picks Made" },
  { end: 10, suffix: "K+", label: "Followers" },
  { end: 3, suffix: "+", label: "Years Experience" },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-background-alt relative">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-accent/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="gradient-text">Proven Track Record</span>
          </h2>
          <p className="text-text-secondary text-center max-w-2xl mx-auto mb-12">
            Numbers don&apos;t lie. See why thousands trust my predictions.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedCounter
              key={stat.label}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary-accent/30 to-transparent" />
    </section>
  );
}
