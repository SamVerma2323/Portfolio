"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    };

    // Ring follows with a smooth trailing effect
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(animate);
    };

    const onMouseEnterInteractive = () => {
      dot.style.transform = "translate(-50%, -50%) scale(2)";
      ring.style.transform = "translate(-50%, -50%) scale(1.5)";
      ring.style.borderColor = "var(--accent)";
      ring.style.opacity = "1";
    };

    const onMouseLeaveInteractive = () => {
      dot.style.transform = "translate(-50%, -50%) scale(1)";
      ring.style.transform = "translate(-50%, -50%) scale(1)";
      ring.style.borderColor = "rgba(139, 92, 246, 0.5)";
      ring.style.opacity = "0.6";
    };

    window.addEventListener("mousemove", onMouseMove);
    animate();

    // Select interactive elements and attach hover listeners
    const attachListeners = () => {
      const interactiveElements = document.querySelectorAll(
        "a, button, [data-cursor-hover]"
      );
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnterInteractive);
        el.addEventListener("mouseleave", onMouseLeaveInteractive);
      });
      return interactiveElements;
    };

    let interactiveElements = attachListeners();

    // Reattach listeners periodically for dynamically rendered content
    const interval = setInterval(() => {
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterInteractive);
        el.removeEventListener("mouseleave", onMouseLeaveInteractive);
      });
      interactiveElements = attachListeners();
    }, 2000);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      clearInterval(interval);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterInteractive);
        el.removeEventListener("mouseleave", onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      {/* Dot - follows cursor instantly */}
      <div
        ref={dotRef}
        className="hidden md:block fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-accent transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: "translate(-50%, -50%) scale(1)",
        }}
      />
      {/* Ring - trails behind with smooth follow */}
      <div
        ref={ringRef}
        className="hidden md:block fixed pointer-events-none z-[9998] w-10 h-10 rounded-full border-2 transition-all duration-300 ease-out will-change-transform"
        style={{
          transform: "translate(-50%, -50%) scale(1)",
          borderColor: "rgba(139, 92, 246, 0.5)",
          opacity: "0.6",
        }}
      />
    </>
  );
}
