"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const timeline = [
  {
    year: "2019–2020",
    title: "Matriculation — 93.4%",
    description: "Completed matriculation at Guru Teg Bahadur Senior Secondary School, Bijnor, Uttar Pradesh with an outstanding 93.4% score.",
  },
  {
    year: "2021–2022",
    title: "Intermediate — 88.6%",
    description: "Completed intermediate studies at Guru Teg Bahadur Senior Secondary School, Bijnor, Uttar Pradesh with 88.6% marks.",
  },
  {
    year: "Since 2023",
    title: "B.Tech CSE — CGPA: 7.17",
    description: "Pursuing Bachelor of Technology in Computer Science and Engineering at Lovely Professional University, Punjab, India.",
  },
  {
    year: "2024",
    title: "AI Specialization Training",
    description: "Completed 2-month AI training covering ML fundamentals, data preprocessing, supervised & unsupervised learning, using Python, NumPy, Pandas, Scikit-learn.",
  },
];

export default function Education() {
  const ref = useRef(null);
  const lineRef = useRef(null);
  const entryRefs = useRef([]);

  useEffect(() => {
    const line = lineRef.current;
    const els = entryRefs.current.filter(Boolean);
    if (!line || !els.length) return;

    // Line drawing animation
    gsap.fromTo(
      line,
      { scaleY: 0, transformOrigin: "top" },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          end: "bottom 80%",
          scrub: 1,
        },
      }
    );

    // Entries stagger
    const container = ref.current;
    if (!container || !els.length) return;

    gsap.set(container, { y: 50, opacity: 0 });
    gsap.set(els, { x: -30, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        once: true,
      }
    });

    tl.to(container, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out"
    })
    .to(els, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out"
    }, "-=0.6");

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="education" className="relative z-10 py-10 px-4 md:px-8">
      <div ref={ref} className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 shadow-premium hover-glow-purple transition-all duration-300">
        <p className="text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
          Journey
        </p>
        <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-16 tracking-tight">
          Education &amp; Timeline
        </h2>

        <div className="relative max-w-2xl mx-auto">
          <div
            ref={lineRef}
            className="absolute left-[19px] md:left-[23px] top-0 w-[2px] h-full bg-accent/20"
          />

          <div className="space-y-12">
            {timeline.map((entry, i) => (
              <div
                key={i}
                ref={(el) => (entryRefs.current[i] = el)}
                className="relative flex gap-6 md:gap-8"
              >
                <div className="relative flex-shrink-0 mt-1">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-accent/30 bg-background flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
                  </div>
                </div>

                <div className="pb-2">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-accent/5 text-accent mb-2">
                    {entry.year}
                  </span>
                  <h3 className="font-heading font-bold text-lg mb-1">
                    {entry.title}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed">
                    {entry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
