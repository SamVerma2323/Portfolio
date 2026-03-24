"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Linkedin, Github, Send } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const ref = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
    const container = ref.current;
    if (!container) return;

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
        
        gsap.from(".contact-content", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          delay: 0.3
        });
      },
    });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Form submission logic simulation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="relative z-10 py-10 px-4 md:px-8">
      <div ref={ref} className="max-w-7xl mx-auto bg-background-secondary border border-border rounded-[2.5rem] p-10 md:p-16 lg:p-20 shadow-premium hover-glow-purple transition-all duration-300">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="contact-content text-sm font-medium text-accent tracking-wider uppercase mb-3 font-body">
            Get in Touch
          </p>
          <h2 className="contact-content font-heading font-extrabold text-4xl md:text-5xl mb-6 tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="contact-content text-secondary text-base mb-4">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="contact-content space-y-5 mb-10">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-border bg-background-secondary text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all resize-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-bold hover:bg-accent-hover transition-all duration-300 hover:shadow-[0_10px_40px_rgba(139,92,246,0.5)] hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed button-premium"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send size={18} />
            </button>
          </form>

          {/* Quick Contact */}
          <div className="contact-content flex justify-center gap-4">
            <a
              href="mailto:vsam76239@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-bold text-secondary hover:border-accent hover:text-accent hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300 bg-background/50 backdrop-blur-sm"
            >
              <Mail size={18} /> Gmail
            </a>
            <a
              href="https://linkedin.com/in/sanyamverma01"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-bold text-secondary hover:border-accent hover:text-accent hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300 bg-background/50 backdrop-blur-sm"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              href="https://github.com/SamVerma2323/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-bold text-secondary hover:border-accent hover:text-accent hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300 bg-background/50 backdrop-blur-sm"
            >
              <Github size={18} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
