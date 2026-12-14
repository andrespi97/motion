import { memo, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { gpuTween } from "../lib/gpuMotion";
import { CV_FILENAME, CV_URL } from "../lib/site";
import { HERO_GRID_CLASS } from "../utils/heroLayout";
import { readPlaybackTier, type PlaybackTier } from "../utils/playback";
import { scrollToSection } from "../utils/scroll";
import Noise from "./Noise";

const FOCUS = ["RAG", "agentes", "automatización documental"];
const FIRST_NAME_CHARS = "ANDRÉS".split("");
const LAST_NAME_CHARS = "PIÑEIRO".split("");

const NameLine = memo(function NameLine({ chars, lineKey }: { chars: string[]; lineKey: string }) {
  return (
    <span className="block whitespace-nowrap">
      {chars.map((char, i) => (
        <span key={`${lineKey}-${i}`} className="hero-name-char gpu-layer inline-block">
          {char}
        </span>
      ))}
    </span>
  );
});

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const [tier, setTier] = useState<PlaybackTier>(readPlaybackTier);
  const lenis = useLenis();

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
    const section = containerRef.current;
    const video = videoRef.current;
    if (!section || tier === "still") return;

    let focusTimer: number | undefined;
    const startFocus = () => {
      focusTimer ??= window.setInterval(() => {
        setFocusIndex((prev) => (prev + 1) % FOCUS.length);
      }, 2200);
    };
    const stopFocus = () => {
      if (focusTimer !== undefined) {
        clearInterval(focusTimer);
        focusTimer = undefined;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startFocus();
          if (video) void video.play().catch(() => {});
        } else {
          stopFocus();
          video?.pause();
        }
      },
      { threshold: 0 },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      stopFocus();
    };
  }, [tier]);

  useEffect(() => {
    const heading = containerRef.current?.querySelector<HTMLElement>(".hero-name");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    heading?.classList.add("hero-name-intro");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", ...gpuTween },
        onComplete: () => {
          requestAnimationFrame(() => heading?.classList.remove("hero-name-intro"));
        },
      });

      tl.fromTo(
        ".hero-blur-in",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.12, delay: 0.2, ...gpuTween },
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
        0.1,
      );
    }, containerRef);

    return () => {
      heading?.classList.remove("hero-name-intro");
      ctx.revert();
    };
  }, []);

  const noise = useMemo(
    () => (
      <Noise
        opacity={0.07}
        size={1}
        fps={0}
        blendMode="soft-light"
        contrast={0.2}
        colored={false}
        dust={0}
        scratches={0}
        scanlines={0}
        flicker={0}
        zIndex={6}
      />
    ),
    [],
  );

  const base = import.meta.env.BASE_URL;
  const poster = `${base}assets/me2-poster.jpg`;
  const videoSrc = tier === "light" ? `${base}assets/me2-mobile.mp4` : `${base}assets/me2.mp4`;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      <div className="absolute inset-0 z-0 gpu-media overflow-hidden">
        {tier === "still" ? (
          <img
            src={poster}
            alt=""
            className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-70"
          />
        ) : (
          <video
            key={tier}
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            className="hero-video-blur gpu-layer absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-[1.02] opacity-70"
            src={videoSrc}
          />
        )}
      </div>

      {tier === "full" ? noise : null}

      <div className={`relative z-10 h-full grid-rows-4 ${HERO_GRID_CLASS}`}>
        <h1
          className="hero-name hero-text-treatment col-start-1 col-span-5 row-start-1 self-start justify-self-start pt-28 md:pt-32 text-left heading-xl font-bold text-4xl md:text-6xl lg:text-[max(3.75rem,5vw)] text-text-primary select-none min-w-0"
          style={{ perspective: "1000px" }}
        >
          <NameLine chars={FIRST_NAME_CHARS} lineKey="first" />
          <NameLine chars={LAST_NAME_CHARS} lineKey="last" />
        </h1>

        <div className="col-start-1 col-span-5 md:col-start-2 md:col-span-4 row-start-3 row-span-2 self-end justify-self-stretch md:justify-self-end flex flex-col items-start md:items-end text-left md:text-right max-w-xl pb-10 md:pb-14 gap-4 md:gap-5">
          <p className="hero-text-treatment hero-blur-in heading-md text-2xl md:text-4xl text-highlight leading-tight">
            AI Product Engineer · Full-Stack
          </p>

          <p className="hero-text-treatment hero-blur-in body-refined text-sm md:text-base text-text-primary max-w-md">
            Construyo productos con IA que llegan a producción: RAG, agentes y automatización documental.
          </p>

          {tier !== "still" && (
            <p className="hero-blur-in caption-editorial text-[10px] text-muted flex items-center gap-2">
              <span>Enfoque</span>
              <span className="inline-flex min-w-[11rem] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={focusIndex}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block text-accent/90"
                  >
                    {FOCUS[focusIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
          )}

          <div className="hero-blur-in flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full md:w-auto md:justify-end">
            <button
              type="button"
              onClick={() => scrollToSection("work", lenis)}
              className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="absolute inset-0 accent-gradient" />
              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              <span className="hero-text-treatment relative z-10 text-white flex items-center justify-center gap-2">
                Ver proyectos
                <span className="gpu-layer inline-flex transition-transform duration-300 group-hover:translate-x-1">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path
                      d="M1 7H13M13 7L7 1M13 7L7 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
            </button>

            <a
              href={CV_URL}
              download={CV_FILENAME}
              className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 border border-stroke/60 bg-surface/30 backdrop-blur-sm text-text-primary text-center transition-all hover:scale-[1.03] hover:border-accent/40 active:scale-[0.98]"
            >
              <span className="hero-text-treatment relative z-10">Descargar CV</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("contact", lenis)}
              className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 border border-stroke/60 bg-surface/30 backdrop-blur-sm text-text-primary transition-all hover:scale-[1.03] hover:border-accent/40 active:scale-[0.98]"
            >
              <span className="hero-text-treatment relative z-10 flex items-center justify-center gap-2">
                Contactar
                <span className="gpu-layer inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
