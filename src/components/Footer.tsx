import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CV_FILENAME, CV_URL, GITHUB_URL, LINKEDIN_URL } from "../lib/site";
import { readPlaybackTier, type PlaybackTier } from "../utils/playback";

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: LINKEDIN_URL, external: true, download: false },
  { name: "GitHub", href: GITHUB_URL, external: true, download: false },
  { name: "Descargar CV", href: CV_URL, external: false, download: true },
];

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

  // Cargar hls.js y el stream al acercarse al footer, no durante la carga inicial.
  // En móvil y con movimiento reducido no se pide el stream.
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

    // Fuera de pantalla el vídeo se pausa: no decodifica ni compite por GPU.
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
      className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-bg pt-28 md:pt-32 pb-8 md:pb-10"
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

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="mb-4">
          <h2 className="text-grain heading-lg text-4xl md:text-6xl lg:text-7xl text-text-primary mb-10 overflow-visible leading-[1.05]">
            ¿Tienes un proyecto en <span className="text-highlight accent-text">mente</span>?
          </h2>
          <div className="inline-block relative group cursor-interact">
            <span className="absolute inset-[-4px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400 blur-sm" />
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <a
              href="mailto:hello@andrespineiro.com"
              className="glass3d relative flex items-center gap-3 rounded-full px-9 py-5 text-text-primary text-lg font-medium transition-transform hover:scale-[1.03] active:scale-[0.96]"
            >
              <span className="glass3d-noise" aria-hidden="true" />
              <span className="glass3d-content flex items-center gap-3">
                hello@andrespineiro.com
                <ArrowUpRight strokeWidth={1.5} className="w-5 h-5 text-accent transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-16 w-full max-w-[1200px]">
        <div className="w-full px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8 text-sm">
          <div className="flex items-center gap-8">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(link.download ? { download: CV_FILENAME } : {})}
                className="cursor-interact caption-editorial text-[11px] text-muted hover:text-accent transition-colors link-underline px-1 py-3 -my-3"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="glass3d glass3d-soft flex items-center gap-3 px-5 py-2.5 rounded-full">
            <span className="glass3d-noise" aria-hidden="true" />
            <span className="glass3d-content flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: "hsl(var(--accent))" }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: "hsl(var(--accent))" }}
                />
              </span>
              <span className="caption-editorial text-[10px] text-text-primary">Disponible para proyectos</span>
            </span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <span className="text-[10px] text-muted">
            © 2026 ANDRÉS PIÑEIRO — Todos los derechos reservados
          </span>
        </div>
      </div>
    </footer>
  );
}
