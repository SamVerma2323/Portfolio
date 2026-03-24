"use client";

import { useEffect, useState } from "react";

export default function SignatureLogo({ onClick }) {
  const [showUnderline, setShowUnderline] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setShowUnderline(true), 2100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href="#home"
      onClick={onClick}
      className="relative inline-flex flex-col items-start group"
      data-cursor-hover
      style={{ textDecoration: "none" }}
    >
      <svg
        viewBox="0 0 215 50"
        className="h-9 md:h-10 w-auto overflow-visible"
        aria-label="Sanyam Verma."
      >
        <defs>
          {/* Subtle purple glow */}
          <filter id="sigGlow" x="-15%" y="-20%" width="130%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
            <feFlood floodColor="#8b5cf6" floodOpacity="0.3" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Soft white glow for underline */}
          <filter id="ulGlow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
            <feFlood floodColor="#ffffff" floodOpacity="0.3" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stroke text — draws in with handwriting animation */}
        <text
          x="6"
          y="38"
          className={`sig-stroke-text ${mounted ? "animate" : ""}`}
          fill="none"
          stroke="#8b5cf6"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#sigGlow)"
          style={{
            fontFamily: "var(--font-signature), cursive",
            fontSize: "34px",
          }}
        >
          Sanyam Verma
        </text>

        {/* Fill text — fades in after stroke completes */}
        <text
          x="6"
          y="38"
          className={`sig-fill-text ${mounted ? "animate" : ""}`}
          fill="#8b5cf6"
          stroke="none"
          filter="url(#sigGlow)"
          style={{
            fontFamily: "var(--font-signature), cursive",
            fontSize: "34px",
          }}
        >
          Sanyam Verma
        </text>

        {/* Small dot after signature */}
        <circle
          cx="201"
          cy="38"
          r="3"
          fill="#8b5cf6"
          filter="url(#sigGlow)"
          className={`sig-dot ${mounted ? "animate" : ""}`}
        />

        {/* Straight white underline */}
        <line
          x1="6"
          y1="46"
          x2="204"
          y2="46"
          stroke="rgba(255, 255, 255, 0.85)"
          strokeWidth="1.5"
          filter="url(#ulGlow)"
          className={`sig-underline ${showUnderline ? "draw" : ""}`}
        />
      </svg>

      <style jsx>{`
        .sig-stroke-text {
          stroke-dasharray: 800;
          stroke-dashoffset: 800;
        }
        .sig-stroke-text.animate {
          animation: drawText 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .sig-fill-text {
          opacity: 0;
        }
        .sig-fill-text.animate {
          animation: fadeIn 0.5s ease forwards;
          animation-delay: 1.6s;
        }

        .sig-dot {
          opacity: 0;
        }
        .sig-dot.animate {
          animation: fadeIn 0.4s ease forwards;
          animation-delay: 1.8s;
        }

        .sig-underline {
          stroke-dasharray: 210;
          stroke-dashoffset: 210;
          opacity: 0;
        }
        .sig-underline.draw {
          opacity: 1;
          animation: drawLine 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes drawText {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }

        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        /* Subtle hover */
        a:hover .sig-stroke-text {
          stroke: #a78bfa;
          transition: stroke 0.3s ease;
        }
        a:hover .sig-fill-text {
          fill: #a78bfa;
          transition: fill 0.3s ease;
        }
      `}</style>
    </a>
  );
}
