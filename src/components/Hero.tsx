import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const ROLES = ["Creative", "Fullstack", "Founder", "Scholar"];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Handle Cycling Roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Handle GSAP Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1, delay: 0.3 }
      );

      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2 },
        0.1
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Video (Integrated) */}
      <div className="absolute inset-0 z-0">
        <video
          src="/assets/me2.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-50 mix-blend-lighten"
        />
        {/* Gradients to fade video perfectly into the black background */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-transparent to-bg/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-16">
        <span className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
          Collection '26
        </span>
        
        <h1 className="name-reveal text-6xl md:text-8xl lg:text-[10rem] font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 drop-shadow-2xl">
          Michael Smith
        </h1>
        
        <div className="blur-in text-lg md:text-2xl text-text-primary mb-4 flex items-center gap-2 drop-shadow-md">
          A{" "}
          <span key={roleIndex} className="font-display italic text-text-primary animate-role-fade-in inline-block">
            {ROLES[roleIndex]}
          </span>
          {" "}lives in Chicago.
        </div>

        <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12 drop-shadow-md">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in flex flex-col sm:flex-row items-center gap-4">
          <button className="relative group rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg transition-transform hover:scale-105 overflow-hidden shadow-xl">
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient" />
            <span className="relative z-10 group-hover:text-text-primary transition-colors duration-300">
              See Works
            </span>
          </button>

          <button className="relative group rounded-full text-sm px-7 py-3.5 border-2 border-stroke bg-bg/50 backdrop-blur-sm text-text-primary transition-all hover:scale-105 hover:border-transparent">
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient" />
            <span className="relative z-10 bg-bg rounded-full px-7 py-3.5 -mx-7 -my-3.5 flex items-center justify-center">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10">
        <span className="text-[10px] text-muted uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-10 bg-stroke relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-text-primary animate-[scroll-down_1.5s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}

