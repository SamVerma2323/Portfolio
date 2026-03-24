"use client";

import { useEffect, useState } from "react";
import { Mail, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const [year, setYear] = useState(2025); // Default fallback

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative z-10 border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-heading font-bold text-base">
              © {year} Sanyam Verma
            </p>
            <p className="text-secondary text-sm mt-0.5">
              Full-Stack Developer | CSE Student
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:vsam76239@gmail.com"
              className="p-3 rounded-full bg-background border border-border text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 group"
              aria-label="Email"
            >
              <Mail size={18} className="group-hover:rotate-12 transition-transform duration-300" />
            </a>
            <a
              href="https://linkedin.com/in/sanyamverma01"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-background border border-border text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 group"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} className="group-hover:-rotate-6 transition-transform duration-300" />
            </a>
            <a
              href="https://github.com/SamVerma2323/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-background border border-border text-secondary hover:text-accent hover:border-accent/40 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 group"
              aria-label="GitHub"
            >
              <Github size={18} className="group-hover:rotate-6 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
