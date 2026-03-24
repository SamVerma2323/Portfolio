"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Code, Briefcase, ExternalLink, Award } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const certificates = [
  {
    title: "Cyber Security",
    organization: "NPTEL",
    year: "2025",
    link: "/certificates/cyber-security-nptel.pdf",
    icon: <ShieldCheck className="w-6 h-6 text-accent" />,
  },
  {
    title: "Web Development",
    organization: "Udemy (HTML, CSS, SASS)",
    year: "2024",
    link: "/certificates/webdev-udemy.pdf",
    icon: <Code className="w-6 h-6 text-accent" />,
  },
  {
    title: "Internship Certificate",
    organization: "Wayspire Internship",
    year: "2024",
    link: "/certificates/wayspire-internship.pdf",
    icon: <Briefcase className="w-6 h-6 text-accent" />,
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const cardRefs = useRef([]);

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
    <section id="certificates" className="relative z-10 py-10 px-4 md:px-8">
      <div ref={ref} className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 shadow-premium hover-glow-purple transition-all duration-300">
        <p className="text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
          Credentials
        </p>
        <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-16 tracking-tight">
          Certifications
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group bg-background/40 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-500" />
              
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 group-hover:scale-110 transition-transform duration-500">
                  {cert.icon}
                </div>
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-background-secondary text-accent border border-accent/20">
                  {cert.year}
                </span>
              </div>
              
              <h3 className="font-heading font-bold text-xl mb-2 text-heading group-hover:text-accent transition-colors duration-300">
                {cert.title}
              </h3>
              <p className="text-secondary text-sm mb-8 line-clamp-2">{cert.organization}</p>
              
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent text-sm font-bold hover:bg-accent hover:text-white transition-all duration-300 w-full justify-center group/btn border border-accent/20"
              >
                View Certificate 
                <ExternalLink size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
