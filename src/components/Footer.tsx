import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  AVAILABILITY,
  CV_FILENAME,
  CV_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  MAILTO,
} from "../lib/site";
import { readPlaybackTier, type PlaybackTier } from "../utils/playback";

const ACTIONS = [
  { name: "Email", href: MAILTO, external: false, download: false },
  { name: "LinkedIn", href: LINKEDIN_URL, external: true, download: false },
  { name: "GitHub", href: GITHUB_URL, external: true, download: false },
  { name: "Descargar CV", href: CV_URL, external: false, download: true },
] as const;

/** Safari/iOS reproduce HLS de forma nativa; el resto (Chrome, Firefox…) necesita hls.js. */
function isSafariWithNativeHls(video: HTMLVideoElement) {
  const ua = navigator.userAgent;
  const isSafari = /safari/i.test(ua) && !/chrome|chromium|edg|crios|fxios/i.test(ua);
  return isSafari && !!video.canPlayType("application/vnd.apple.mpegurl");
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [tier, setTier] = useState<PlaybackTier>(readPlaybackTier);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    const sync = () => setTier(readPlaybackTier());
    sync();
    reduce.addEventListener("change", sync);
    narrow.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      narrow.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (tier !== "full") return;
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVideoReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [tier]);

  useEffect(() => {
    if (!videoReady || tier !== "full") return;

    const video = videoRef.current;
    if (!video) return;

    const videoSrc =
      "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    let cancelled = false;
    let hlsInstance: import("hls.js").default | null = null;

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0 },
    );
    visibility.observe(video);

    if (isSafariWithNativeHls(video)) {
      video.src = videoSrc;
    } else {
      void import("hls.js").then(({ default: Hls }) => {
        if (cancelled) return;

        if (Hls.isSupported()) {
          hlsInstance = new Hls();
          hlsInstance.loadSource(videoSrc);
          hlsInstance.attachMedia(video);
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = videoSrc;
        }
      });
    }

    return () => {
      cancelled = true;
      visibility.disconnect();
      video.pause();
      hlsInstance?.destroy();
    };
  }, [videoReady, tier]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="scroll-mt-24 relative bg-bg pt-20 md:pt-28 pb-8 md:pb-12 overflow-x-clip"
    >
      {tier === "full" && (
        <div className="absolute inset-0 z-0 gpu-media overflow-hidden pointer-events-none">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            className="gpu-layer footer-video-grade absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-bg to-transparent" />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-14 md:mb-20 max-w-4xl">
          <h2 className="heading-lg text-3xl md:text-5xl lg:text-6xl text-text-primary mb-8 leading-[1.08] text-balance">
            {AVAILABILITY}
          </h2>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
            {ACTIONS.map((action) => (
              <a
                key={action.name}
                href={action.href}
                {...(action.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...(action.download ? { download: CV_FILENAME } : {})}
                className="cursor-interact inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 glass-panel text-text-primary text-sm font-medium transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                {action.name === "Email" ? EMAIL : action.name}
                <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-2 text-center">
          <span className="text-[10px] text-muted">
            © 2026 ANDRÉS PIÑEIRO — Todos los derechos reservados
          </span>
        </div>
      </div>
    </footer>
  );
}
