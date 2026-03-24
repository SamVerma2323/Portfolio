"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FeaturedProject() {
  const ref = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    gsap.set(el, { y: 60, opacity: 0 });

    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        });
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section ref={ref} className="relative z-10 py-10 px-4 md:px-8">
      <div 
        ref={contentRef}
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-14 shadow-premium hover-glow-purple transition-all duration-300"
      >
        <div className="relative h-64 md:h-auto min-h-[280px] overflow-hidden">
            <Image
              src="/projects/coworking.png"
              alt="Coworking Space Management System — MERN Stack"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
          <div className="p-10 md:p-16 flex flex-col justify-center">
            <p className="text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
              Featured Project
            </p>
            <h3 className="font-heading font-extrabold text-3xl md:text-4xl mb-5 tracking-tight text-foreground">
              Coworking Space Management System
            </h3>
            <p className="text-secondary text-[15px] leading-relaxed mb-6">
              A full-stack MERN application that automates coworking space
              operations — desk booking, meeting room reservations, member
              management, billing, and announcements with JWT authentication
              and role-based access control.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["React", "Node.js", "Express.js", "MongoDB", "JWT"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
            <div>
              <a
                href="https://github.com/SamVerma2323/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-3 rounded-full bg-accent text-white text-sm font-bold hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_10px_40px_rgba(139,92,246,0.5)] hover:scale-[1.03] active:scale-95 button-premium"
              >
                View Project →
              </a>
            </div>
          </div>
      </div>
    </section>
  );
}

