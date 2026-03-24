"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ExternalLink, Github } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "Coworking Space Management System",
    description: "A full-stack MERN application to automate coworking space operations, including desk booking, meeting room reservations, and member management.",
    summary: "Developed a full-stack MERN application to automate coworking space operations. Built RESTful APIs using Node.js and Express.js with MongoDB, implementing JWT-based authentication, role-based access, and modules for booking, announcements, and billing management. Delivered a scalable platform with real-time booking and availability tracking.",
    tools: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    highlights: ["Full-stack MERN architecture", "JWT-based authentication", "Role-based access control", "Real-time booking & availability tracking", "Billing management module"],
    github: "https://github.com/SamVerma2323/",
    demo: "#",
    image: "/projects/coworking.png",
  },
  {
    title: "Sports League & Team Management System",
    description: "A role-based sports management web application enabling players, teams, and admins to manage matches, performance data, and communication.",
    summary: "Created a role-based sports management web application using PHP and MySQL. Implemented modules for match scheduling, player performance tracking, team management, and join-team requests. Delivered a functional multi-role platform with 10+ interconnected modules, supporting real-time data updates.",
    tools: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    highlights: ["Role-based access for players, teams & admins", "Match scheduling system", "Player performance tracking", "10+ interconnected modules", "Real-time data updates"],
    github: "https://github.com/SamVerma2323/",
    demo: "#",
    image: "/projects/sports-league.png",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = sectionRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    gsap.set(container, { y: 50, opacity: 0 });

    ScrollTrigger.create({
      trigger: container,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(container, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        });
      }
    });

    // Wait for layout
    const timer = setTimeout(() => {
      const totalWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const distance = totalWidth - viewportWidth;

      if (distance <= 0) return;

      const tween = gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.kill();
        ScrollTrigger.getAll().forEach((t) => {
          if (t.trigger === section) t.kill();
        });
      };
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section id="projects" ref={sectionRef} className="relative z-10 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 lg:px-20 shadow-premium hover-glow-purple transition-all duration-300">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <p className="text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
            My Work
          </p>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground tracking-tight">
            Project Showcase
          </h2>
        </div>

        <div
          ref={trackRef}
          className="flex gap-8 px-10 md:px-16 pb-10 will-change-transform"
        >
          {projects.map((project, i) => (
            <div
              key={i}
              onClick={() => setSelectedProject(project)}
              className="group flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[40vw] lg:w-[400px] bg-background border border-border rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-accent/30"
            >
              <div className="relative h-56 md:h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 85vw, (max-width: 768px) 70vw, (max-width: 1024px) 45vw, 420px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-accent transition-colors duration-300 relative inline-block text-heading">
                  {project.title}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-500" />
                </h3>
                <p className="text-secondary text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-accent text-sm font-semibold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-background-secondary border border-border rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8 md:p-10">
              <div className="flex items-start justify-between mb-6">
                <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-heading">
                  {selectedProject.title}
                </h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full text-secondary hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="text-secondary text-[15px] leading-relaxed mb-6">
                {selectedProject.summary}
              </p>

              <div className="mb-6">
                <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-secondary mb-3">
                  Tools Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-accent/5 text-accent border border-accent/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-secondary mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white text-sm font-bold hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_10px_40px_rgba(139,92,246,0.5)] hover:scale-[1.03] active:scale-95 button-premium"
                >
                  <Github size={18} /> View on GitHub
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  Full Case Study →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
