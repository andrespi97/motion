import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CV_FILENAME, CV_URL, GITHUB_URL, LINKEDIN_URL } from "../lib/site";
import { readPlaybackTier, type PlaybackTier } from "../utils/playback";

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: LINKEDIN_URL, external: true, download: false },
  { name: "GitHub", href: GITHUB_URL, external: true, download: false },
  { name: "Descargar CV", href: CV_URL, external: false, download: true },
];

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

  // Fuera de pantalla el vídeo se pausa: no decodifica ni compite por GPU.
  useEffect(() => {
    if (!videoReady || tier !== "full") return;
    const video = videoRef.current;
    if (!video) return;

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    visibility.observe(video);

    return () => {
      visibility.disconnect();
      video.pause();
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
          aria-hidden="true"
          src={videoReady ? `${import.meta.env.BASE_URL}assets/me2.mp4` : undefined}
          className="gpu-layer footer-video-grade absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-bg to-transparent" />
      </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center gap-5 px-4 text-center md:gap-6">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(link.download ? { download: CV_FILENAME } : {})}
            className="group cursor-interact heading-lg text-grain flex items-center gap-4 text-5xl leading-[1.05] text-text-primary transition-colors hover:text-accent md:text-7xl lg:text-8xl"
          >
            {link.name}
            <ArrowUpRight
              strokeWidth={1.25}
              className="h-8 w-8 text-accent transition-transform duration-300 group-hover:rotate-45 md:h-12 md:w-12 lg:h-16 lg:w-16"
            />
          </a>
        ))}
      </div>

      <div className="relative z-10 mx-auto mt-16 w-full max-w-[1200px]">
        <div className="mt-8 text-center">
          <span className="text-[10px] text-muted">
            © 2026 ANDRÉS PIÑEIRO — Todos los derechos reservados ·{" "}
            <a href={`${import.meta.env.BASE_URL}privacidad/index.html`} className="cursor-interact link-underline hover:text-accent">
              Privacidad
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
