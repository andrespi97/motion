import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gpuTween } from "../lib/gpuMotion";
import { ArrowUpRight } from "lucide-react";

const ITEMS = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=600",
];

export default function Explorations() {
  const containerRef = useRef<HTMLElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the center content
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: centerRef.current,
        pinSpacing: false,
      });

      // Parallax columns
      gsap.to(col1Ref.current, {
        yPercent: -50,
        ease: "none",
        ...gpuTween,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(col2Ref.current, {
        yPercent: -80,
        ease: "none",
        ...gpuTween,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-bg min-h-[300vh] overflow-hidden">
      {/* Ambient warm glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] opacity-[0.04] pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(32, 80%, 55%) 0%, transparent 50%)",
        }}
      />

      {/* Layer 1: Pinned Center */}
      <div 
        ref={centerRef} 
        className="absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center z-10 pointer-events-none px-4"
      >
        <div className="glass-panel p-10 md:p-14 rounded-[40px] text-center max-w-xl shadow-2xl shadow-black/20 pointer-events-auto">
          <span className="caption-editorial mb-7 block">Explorations</span>
          <h2 className="heading-lg text-5xl md:text-7xl text-text-primary tracking-tight mb-6">
            Visual{" "}
            <span className="font-display italic accent-text">playground</span>
          </h2>
          <p className="body-refined text-muted mb-10 text-sm md:text-base">
            A collection of daily renders, experimental interactions, and creative coding snippets.
          </p>
          <a 
            href="#" 
            className="cursor-interact inline-flex items-center gap-2.5 text-sm font-medium text-accent hover:text-text-primary transition-colors link-underline"
          >
            Follow on Dribbble <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-auto">
        <div className="max-w-[1400px] mx-auto h-full px-6 flex justify-between">
          {/* Column 1 (Left) */}
          <div ref={col1Ref} className="gpu-layer gpu-motion w-[45%] md:w-[35%] flex flex-col gap-14 pt-[50vh]">
            {ITEMS.slice(0, 3).map((img, i) => (
              <div 
                key={`left-${i}`} 
                className="gpu-layer cursor-interact aspect-square max-w-[320px] rounded-3xl overflow-hidden border border-stroke/30 transition-transform duration-500 hover:scale-[1.04] hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 exploration-card"
                style={{ transform: `rotate(${i % 2 === 0 ? -4 : 3}deg)` }}
              >
                <img 
                  src={img} 
                  alt="Exploration" 
                  className="w-full h-full object-cover transition-[filter] duration-500 hover:saturate-[1.2]"
                />
              </div>
            ))}
          </div>

          {/* Column 2 (Right) */}
          <div ref={col2Ref} className="gpu-layer gpu-motion w-[45%] md:w-[35%] flex flex-col items-end gap-20 md:gap-40 pt-[100vh]">
            {ITEMS.slice(3, 6).map((img, i) => (
              <div 
                key={`right-${i}`} 
                className="gpu-layer cursor-interact aspect-square max-w-[320px] rounded-3xl overflow-hidden border border-stroke/30 transition-transform duration-500 hover:scale-[1.04] hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 exploration-card"
                style={{ transform: `rotate(${i % 2 === 0 ? 4 : -3}deg)` }}
              >
                <img 
                  src={img} 
                  alt="Exploration" 
                  className="w-full h-full object-cover transition-[filter] duration-500 hover:saturate-[1.2]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
