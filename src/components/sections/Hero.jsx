"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Eye, Download, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-greeting", { y: 40, opacity: 0, duration: 0.8 })
        .from(".hero-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(".hero-desc", { y: 30, opacity: 0, duration: 0.7 }, "-=0.3")
        .from(".hero-buttons", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(".hero-portrait", { scale: 0.9, opacity: 0, duration: 1 }, "-=0.6");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    setTilt({ x: y, y: x });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="home" className="relative z-10 pt-32 pb-10 px-4 md:px-8">
      <div 
        ref={sectionRef}
        className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 lg:p-20 shadow-premium hover-glow-purple hover:-translate-y-2 transition-all duration-300"
      >
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <div className="order-2 md:order-1">
            <p className="hero-greeting text-sm font-medium text-accent tracking-wider uppercase mb-4 font-body">
              Welcome to my portfolio
            </p>
            <h1 className="hero-title font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-5 text-foreground">
              Hi, I&apos;m{" "}
              <span className="relative">
                Sanyam Verma
                <span className="absolute -bottom-2 left-0 w-full h-[4px] bg-accent/40 rounded-full" />
              </span>
            </h1>
            <p className="hero-subtitle font-heading text-xl sm:text-2xl text-secondary font-medium mb-6">
              Full-Stack Developer &amp; CSE Student
            </p>
            <p className="hero-desc text-secondary text-base sm:text-[17px] leading-relaxed max-w-lg mb-8">
              I build full-stack web applications using the MERN stack, Java,
              and modern frameworks. Passionate about creating scalable,
              user-centric solutions with clean and efficient code.
            </p>
            <div className="hero-buttons flex flex-wrap gap-4 items-center">
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-3.5 rounded-full bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_10px_40px_rgba(139,92,246,0.5)] hover:scale-[1.03] active:scale-95 button-premium"
              >
                Contact Me
              </a>
              
              {/* Custom Resume Card/Button */}
              <div className="relative group inline-flex h-[46px] w-[140px] rounded-full overflow-hidden border border-border text-foreground font-semibold text-sm hover:border-transparent transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer">
                {/* Default text */}
                <span className="absolute inset-0 flex items-center justify-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-95 bg-transparent">
                  Resume
                </span>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white hover:bg-accent transition-colors duration-300"
                    title="View Resume"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Eye size={15} />
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Sanyam_Verma_Resume.pdf"
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white hover:bg-accent transition-colors duration-300"
                    title="Download Resume"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Download size={15} />
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 ml-2">
                <a
                  href="https://github.com/SamVerma2323/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-background border border-border text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 group"
                  aria-label="GitHub"
                >
                  <Github size={20} className="group-hover:rotate-6 transition-transform duration-300" />
                </a>
                <a
                  href="https://linkedin.com/in/sanyamverma01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-background border border-border text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} className="group-hover:-rotate-6 transition-transform duration-300" />
                </a>
                <a
                  href="mailto:vsam76239@gmail.com"
                  className="p-3 rounded-full bg-background border border-border text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 group"
                  aria-label="Email"
                >
                  <Mail size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Right – Portrait */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div
              ref={portraitRef}
              className="hero-portrait relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] cursor-none"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                perspective: "1000px",
              }}
            >
              <div
                className="relative w-full h-full rounded-3xl overflow-hidden transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                <Image
                  src="/hero-portrait.jpeg"
                  alt="Sanyam Verma — Full-Stack Developer"
                  fill
                  className="object-cover rounded-3xl"
                  priority
                  sizes="(max-width: 768px) 300px, 400px"
                />
              </div>
              {/* Glow ring */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/10 to-transparent -z-10 blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
