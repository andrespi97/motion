import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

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
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(col2Ref.current, {
        yPercent: -80, // Moves faster
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-bg min-h-[300vh] overflow-hidden">
      {/* Layer 1: Pinned Center */}
      <div 
        ref={centerRef} 
        className="absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center z-10 pointer-events-none px-4"
      >
        <div className="bg-bg/80 backdrop-blur-xl p-8 md:p-12 border border-stroke rounded-[40px] text-center max-w-xl shadow-2xl pointer-events-auto">
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-6 block">
            Explorations
          </span>
          <h2 className="text-5xl md:text-7xl text-text-primary tracking-tight mb-6">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="text-muted mb-8">
            A collection of daily renders, experimental interactions, and creative coding snippets.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-sm text-text-primary hover:text-accent transition-colors">
            Follow on Dribbble <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-auto">
        <div className="max-w-[1400px] mx-auto h-full px-6 flex justify-between">
          {/* Column 1 (Left) */}
          <div ref={col1Ref} className="w-[45%] md:w-[35%] flex flex-col gap-12 pt-[50vh]">
            {ITEMS.slice(0, 3).map((img, i) => (
              <div 
                key={`left-${i}`} 
                className="aspect-square max-w-[320px] rounded-3xl overflow-hidden border border-stroke cursor-pointer transition-transform hover:scale-105"
                style={{ transform: `rotate(${i % 2 === 0 ? -5 : 3}deg)` }}
              >
                <img src={img} alt="Exploration" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Column 2 (Right) */}
          <div ref={col2Ref} className="w-[45%] md:w-[35%] flex flex-col items-end gap-20 md:gap-40 pt-[100vh]">
            {ITEMS.slice(3, 6).map((img, i) => (
              <div 
                key={`right-${i}`} 
                className="aspect-square max-w-[320px] rounded-3xl overflow-hidden border border-stroke cursor-pointer transition-transform hover:scale-105"
                style={{ transform: `rotate(${i % 2 === 0 ? 5 : -4}deg)` }}
              >
                <img src={img} alt="Exploration" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
