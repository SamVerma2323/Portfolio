"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const skills = [
  {
    category: "Languages",
    icon: "💻",
    tools: ["Java", "JavaScript", "C", "PHP", "C++"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    tools: ["HTML & CSS", "React", "Next.js", "Responsive Design"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    tools: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Databases & Tools",
    icon: "🗄️",
    tools: ["MySQL", "MongoDB", "Postman", "Git & GitHub"],
  },
  {
    category: "AI & Data Science",
    icon: "🤖",
    tools: ["Python", "NumPy", "Pandas", "Scikit-learn"],
  },
  {
    category: "Soft Skills",
    icon: "🧠",
    tools: ["Problem-Solving", "Analytical Thinking", "Adaptability", "Team Collaboration"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const cardRefs = useRef([]);
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    const container = ref.current;
    const els = cardRefs.current.filter(Boolean);
    if (!container || !els.length) return;

    gsap.set(container, { y: 50, opacity: 0 });
    gsap.set(els, { y: 30, opacity: 0 });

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
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.6");

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="skills" className="relative z-10 py-10 px-4 md:px-8">
      <div ref={ref} className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 shadow-premium hover-glow-purple hover:-translate-y-2 transition-all duration-300">
        <p className="text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
          Expertise
        </p>
        <h2 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-16 tracking-tight">
          Skills &amp; Tools
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group bg-background border border-border rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:-translate-y-1"
              onMouseEnter={() => setExpandedIndex(i)}
              onMouseLeave={() => setExpandedIndex(null)}
              onClick={() =>
                setExpandedIndex(expandedIndex === i ? null : i)
              }
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{skill.icon}</span>
                <h3 className="font-heading font-semibold text-lg text-heading">
                  {skill.category}
                </h3>
              </div>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  expandedIndex === i ? "max-h-48 opacity-100 mt-3" : "max-h-0 opacity-0"
                }`}
              >
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
                  {skill.tools.map((tool, j) => (
                    <span
                      key={j}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-accent/5 text-accent border border-accent/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
