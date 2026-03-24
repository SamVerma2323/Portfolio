"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const badges = [
  { label: "B.Tech CSE Student", icon: "🎓" },
  { label: "Full-Stack Developer", icon: "💻" },
  { label: "MERN Stack & Java", icon: "⚡" },
  { label: "Open to Opportunities", icon: "🚀" },
];

export default function CredibilityStrip() {
  const ref = useRef(null);
  const badgeRefs = useRef([]);

  useEffect(() => {
    const els = badgeRefs.current.filter(Boolean);
    if (!els.length) return;

    gsap.set(els, { y: 30, opacity: 0 });

    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(els, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
        });
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section ref={ref} className="relative z-10 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-8 md:p-12 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {badges.map((badge, i) => (
            <div
              key={i}
              ref={(el) => (badgeRefs.current[i] = el)}
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-background border border-border text-sm font-semibold text-secondary hover:border-accent/50 hover:text-foreground transition-all duration-300"
            >
              <span className="text-xl">{badge.icon}</span>
              {badge.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
