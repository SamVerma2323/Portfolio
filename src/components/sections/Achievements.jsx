"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const achievements = [
  { number: 100, suffix: "+", label: "LeetCode & GFG Questions Solved" },
  { number: 648, suffix: "", label: "Day Japanese Learning Streak" },
  { number: 2, suffix: "", label: "Full-Stack Projects Built" },
  { number: 30, suffix: "", label: "Certifications Earned" },
];

function CountUpNumber({ target, suffix, triggered }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => setCount(Math.round(obj.val)),
    });
  }, [target, triggered]);

  return (
    <span className="font-heading font-extrabold text-4xl md:text-5xl text-foreground">
      {count}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const blockRefs = useRef([]);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const container = ref.current;
    const els = blockRefs.current.filter(Boolean);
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
        ease: "power2.out",
        onStart: () => setTriggered(true)
      }, "-=0.6");

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="achievements" className="relative z-10 py-10 px-4 md:px-8">
      <div ref={ref} className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 shadow-premium hover-glow-purple transition-all duration-300">
        <p className="text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
          Milestones
        </p>
        <h2 className="font-heading font-extrabold text-4xl md:text-5xl text-heading mb-16 tracking-tight">
          Achievements
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <div
              key={i}
              ref={(el) => (blockRefs.current[i] = el)}
              className="text-center p-8 md:p-10 bg-background border border-border rounded-2xl hover:border-accent/20 hover:shadow-xl transition-all duration-300"
            >
              <CountUpNumber
                target={item.number}
                suffix={item.suffix}
                triggered={triggered}
              />
              <p className="text-secondary text-sm mt-2 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
