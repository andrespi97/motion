import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { gpuTween } from "../lib/gpuMotion";

const ROLES = ["Creative", "Fullstack", "Founder", "Scholar"];
const NAME_CHARS = "Andrés Piñeiro".split("");

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Handle Cycling Roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  // Handle GSAP Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", ...gpuTween } });

      tl.fromTo(
        ".hero-blur-in",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.12, delay: 0.2, ...gpuTween }
      );

      tl.fromTo(
        ".hero-name-char",
        { opacity: 0, y: 80, rotationX: -45 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1.4,
          stagger: 0.04,
          ease: "power4.out",
          ...gpuTween,
        },
        0.1
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={containerRef} className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 gpu-media overflow-hidden">
        <video
          src="/assets/me2.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="gpu-layer absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-40 mix-blend-lighten hero-video-grade"
        />
        {/* Warm gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/40 to-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/80 via-transparent to-bg/80" />
        {/* Warm ambient glow behind hero */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] opacity-[0.08] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, hsl(32, 80%, 55%) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Decorative side labels */}
      <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col gap-8">
        <div className="writing-mode-vertical text-[10px] text-muted uppercase tracking-[0.4em] select-none"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)" }}
        >
          Portfolio — Collection '26
        </div>
        <div className="w-px h-16 bg-gradient-to-b from-accent/50 to-transparent mx-auto" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto mt-12">
        <span className="hero-blur-in caption-editorial mb-6 block">
          Collection '26
        </span>

        {/* Name — Character-by-character reveal */}
        <h1 className="heading-xl text-6xl md:text-8xl lg:text-[9vw] whitespace-nowrap text-text-primary mb-6 select-none" style={{ perspective: "1000px" }}>
          {NAME_CHARS.map((char, i) => (
            <span
              key={i}
              className="hero-name-char gpu-layer inline-block"
              style={{
                display: char === " " ? "inline" : "inline-block",
                fontStyle: i >= 7 ? "italic" : "normal",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Role cycler */}
        <div className="hero-blur-in text-lg md:text-2xl text-text-primary mb-5 flex items-center gap-2.5">
          <span className="text-muted">A</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIndex}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="gpu-layer gpu-motion font-display italic accent-text text-2xl md:text-3xl inline-block"
            >
              {ROLES[roleIndex]}
            </motion.span>
          </AnimatePresence>
          <span className="text-muted">based in Spain.</span>
        </div>

        <p className="hero-blur-in body-refined text-sm md:text-base text-muted max-w-lg mb-14">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="hero-blur-in flex flex-col sm:flex-row items-center gap-4">
          {/* Primary CTA */}
          <button className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.98]">
            <span className="absolute inset-0 accent-gradient" />
            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            <span className="relative z-10 text-white flex items-center gap-2">
              See Works
              <span className="gpu-layer inline-flex transition-transform duration-300 group-hover:translate-x-1">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              </span>
            </span>
          </button>

          {/* Secondary CTA */}
          <button className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 border border-stroke/60 bg-surface/30 backdrop-blur-sm text-text-primary transition-all hover:scale-[1.03] hover:border-accent/40 active:scale-[0.98]">
            <span className="relative z-10 flex items-center gap-2">
              Reach out
              <span className="gpu-layer inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="caption-editorial text-[10px]">Scroll</span>
        <div className="w-px h-12 bg-stroke/40 relative overflow-hidden">
          <div className="gpu-layer absolute top-0 left-0 w-full h-full bg-accent animate-[scroll-down_1.5s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Bottom editorial line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stroke to-transparent z-10" />
    </section>
  );
}
