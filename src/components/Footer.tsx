import { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Handle Video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const videoSrc = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoSrc;
    }
  }, []);

  // Handle Marquee
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden border-t border-stroke">
      {/* Background Video (Flipped) */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-[1400px] mx-auto">
        {/* Marquee */}
        <div className="w-full overflow-hidden mb-16 md:mb-24 opacity-80 mix-blend-overlay">
          <div ref={marqueeRef} className="flex whitespace-nowrap">
            {/* Repeated text for marquee */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-[10rem] md:text-[15rem] font-display italic text-white leading-none px-8">
                    BUILDING THE FUTURE •
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mb-24 px-4">
          <h2 className="text-4xl md:text-6xl text-text-primary tracking-tight mb-8">
            Have a project in mind?
          </h2>
          <div className="inline-block relative group">
            <span className="absolute inset-[-4px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <a 
              href="mailto:hello@michaelsmith.com"
              className="relative flex items-center gap-3 rounded-full px-8 py-4 bg-surface/80 backdrop-blur-xl border border-white/10 text-text-primary text-lg transition-transform hover:scale-105"
            >
              hello@michaelsmith.com <ArrowUpRight className="w-5 h-5 text-muted" />
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="w-full px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted">
          <div className="flex items-center gap-6">
            {["Twitter", "LinkedIn", "Dribbble", "GitHub"].map((link) => (
              <a key={link} href="#" className="hover:text-text-primary transition-colors">
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 bg-surface/50 px-4 py-2 rounded-full border border-stroke">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span>Available for projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
