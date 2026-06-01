import { useEffect, useRef } from "react";
import gsap from "gsap";
import { gpuTween } from "../lib/gpuMotion";
import { ArrowUpRight } from "lucide-react";

const SOCIAL_LINKS = [
  { name: "Twitter", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "Dribbble", href: "#" },
  { name: "GitHub", href: "#" },
];

export default function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Handle Video — hls.js only when native HLS is unavailable (Chrome, Firefox, etc.)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const videoSrc =
      "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoSrc;
      return;
    }

    let cancelled = false;
    let hlsInstance: import("hls.js").default | null = null;

    void import("hls.js").then(({ default: Hls }) => {
      if (cancelled || !videoRef.current) return;
      if (!Hls.isSupported()) return;

      hlsInstance = new Hls();
      hlsInstance.loadSource(videoSrc);
      hlsInstance.attachMedia(videoRef.current);
    });

    return () => {
      cancelled = true;
      hlsInstance?.destroy();
    };
  }, []);

  // Handle Marquee
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 45,
        ease: "none",
        repeat: -1,
        ...gpuTween,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer id="resume" className="relative bg-bg pt-20 md:pt-28 pb-8 md:pb-12 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 gpu-media overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="gpu-layer footer-video-grade absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div className="absolute inset-0 bg-black/70" />
        {/* Warm gradient from bottom */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
          style={{
            background: "linear-gradient(to top, hsl(20, 8%, 5%) 0%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-[1400px] mx-auto">
        {/* Editorial Divider */}
        <div className="editorial-divider w-[calc(100%-3rem)] mb-16 md:mb-20 mx-6" />

        {/* Marquee */}
        <div className="w-full overflow-hidden mb-20 md:mb-28 opacity-60 mix-blend-overlay select-none">
          <div ref={marqueeRef} className="gpu-layer gpu-motion flex whitespace-nowrap">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center">
                {[...Array(4)].map((_, j) => (
                  <span 
                    key={j} 
                    className="text-[8rem] md:text-[13rem] font-display italic text-white/90 leading-none px-6"
                    style={{ letterSpacing: "-0.04em" }}
                  >
                    BUILDING THE FUTURE
                    <span className="text-accent mx-6">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mb-28 px-4">
          <span className="caption-editorial mb-6 block">Let's collaborate</span>
          <h2 className="heading-lg text-4xl md:text-6xl lg:text-7xl text-text-primary tracking-tight mb-10">
            Have a project in <span className="font-display italic accent-text">mind</span>?
          </h2>
          <div className="inline-block relative group cursor-interact">
            <span className="absolute inset-[-4px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400 blur-sm" />
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <a 
              href="mailto:hello@andrespineiro.com"
              className="relative flex items-center gap-3 rounded-full px-9 py-5 glass-panel text-text-primary text-lg font-medium transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              hello@andrespineiro.com 
              <ArrowUpRight className="w-5 h-5 text-accent transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="w-full px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 text-sm">
          {/* Social Links */}
          <div className="flex items-center gap-8">
            {SOCIAL_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="cursor-interact caption-editorial text-[11px] text-muted hover:text-accent transition-colors link-underline"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Availability */}
          <div className="flex items-center gap-3 glass-panel px-5 py-2.5 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "hsl(var(--accent))" }}
              />
              <span className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: "hsl(var(--accent))" }}
              />
            </span>
            <span className="caption-editorial text-[10px] text-text-primary">Available for projects</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 text-center">
          <span className="text-[10px] text-muted tracking-wider">
            © 2026 Andrés Piñeiro — All rights reserved
          </span>
        </div>
      </div>
    </footer>
  );
}
