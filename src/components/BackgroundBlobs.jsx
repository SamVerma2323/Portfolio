"use client";

import { useEffect, useRef } from "react";

export default function BackgroundBlobs() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
      const blobs = container.querySelectorAll(".blob");
      blobs.forEach((blob, i) => {
        const factor = (i + 1) * 0.3;
        blob.style.transform = `translate(${mouseX * factor}px, ${mouseY * factor}px)`;
      });
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="blob absolute rounded-full opacity-[0.10]"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)",
          top: "10%",
          right: "-5%",
          animation: "float1 20s ease-in-out infinite",
        }}
      />
      <div
        className="blob absolute rounded-full opacity-[0.08]"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)",
          bottom: "20%",
          left: "-5%",
          animation: "float2 25s ease-in-out infinite",
        }}
      />
      <div
        className="blob absolute rounded-full opacity-[0.06]"
        style={{
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, #a78bfa 0%, transparent 70%)",
          top: "50%",
          left: "40%",
          animation: "float3 22s ease-in-out infinite",
        }}
      />
    </div>
  );
}
