import { memo, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { scrollToSection } from "../utils/scroll";
import { gpuTween } from "../lib/gpuMotion";
import { CV_FILENAME, CV_URL } from "../lib/site";
import { HERO_GRID_CLASS, UI_MAX_WIDTH } from "../utils/heroLayout";
import { readPlaybackTier, type PlaybackTier } from "../utils/playback";
import Noise from "./Noise";

const ROLES = ["Desarrollador Full Stack", "Desarrollador de IA"];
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
  const [roleIndex, setRoleIndex] = useState(0);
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

  // El ciclo de palabras y el vídeo solo se animan con el héroe en pantalla:
  // fuera de la vista no hay renders, decodificación ni GPU de fondo.
  useEffect(() => {
    const section = containerRef.current;
    const video = videoRef.current;
    if (!section || tier === "still") return;

    let roleTimer: number | undefined;
    const startRoles = () => {
      roleTimer ??= window.setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 2200);
    };
    const stopRoles = () => {
      if (roleTimer !== undefined) {
        clearInterval(roleTimer);
        roleTimer = undefined;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startRoles();
          if (video) void video.play().catch(() => {});
        } else {
          stopRoles();
          video?.pause();
        }
      },
      { threshold: 0 },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      stopRoles();
    };
  }, [tier]);

  useEffect(() => {
    const heading = containerRef.current?.querySelector<HTMLElement>(".hero-name");

    // Con movimiento reducido no hay intro: el grano queda aplicado desde el inicio.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // El filtro de grano de la tipografía re-ejecuta feTurbulence por cada
    // frame de la intro; se aplica cuando la animación de los caracteres acaba.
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

  // El grano es estático (fps 0): se memoiza para no recrear sus props ni
  // volver a montar el canvas en cada ciclo de la palabra del héroe.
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
        className="hero-noise"
      />
    ),
    [],
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      <div className="hero-video-wrap absolute inset-0 z-0 gpu-media overflow-hidden">
        {tier === "still" ? (
          <img
            src={`${import.meta.env.BASE_URL}assets/me2-poster.jpg`}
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
            poster={`${import.meta.env.BASE_URL}assets/me2-poster.jpg`}
            className="hero-video-blur gpu-layer absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-[1.02] opacity-70"
            src={`${import.meta.env.BASE_URL}assets/${tier === "light" ? "me2-mobile.mp4" : "me2.mp4"}`}
          />
        )}
        <div className="hero-bottom-fade" aria-hidden="true" />
      </div>

      {tier === "full" ? noise : null}

      <div className={`relative z-10 h-full grid-rows-5 ${UI_MAX_WIDTH} ${HERO_GRID_CLASS}`}>
        <h1
          className="hero-name hero-text-treatment hero-name-size col-start-2 col-end-5 sm:col-end-4 row-start-2 self-center justify-self-start text-left heading-xl font-bold text-text-primary select-none min-w-0"
          style={{ perspective: "1000px" }}
        >
          <NameLine chars={FIRST_NAME_CHARS} lineKey="first" />
          <NameLine chars={LAST_NAME_CHARS} lineKey="last" />
        </h1>

        <div className="col-start-2 col-end-5 sm:col-end-4 row-start-3 self-center justify-self-start flex w-full flex-col items-start text-left gap-3 sm:gap-4 md:gap-6">
          <div className="hero-blur-in text-base sm:text-lg md:text-2xl text-text-primary flex flex-wrap items-center justify-start gap-x-3 gap-y-1 overflow-visible">
            <span className="hero-text-treatment text-text-primary shrink-0">Soy</span>
            <span className="hero-role-slot inline-flex shrink-0 items-center justify-center overflow-visible">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="gpu-layer gpu-motion inline-block"
                >
                  <span className="hero-role-word hero-text-treatment text-highlight text-xl sm:text-3xl md:text-4xl inline-block leading-[1.35] py-0.5">
                    {ROLES[roleIndex]}
                  </span>
                </motion.span>
              </AnimatePresence>
            </span>
            <motion.span layout="position" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="hero-text-treatment text-text-primary shrink-0">con base en España.</motion.span>
          </div>
        </div>

        <p className="hero-text-treatment hero-blur-in body-refined col-start-2 col-end-6 sm:col-start-4 sm:col-end-6 row-start-4 self-center justify-self-start text-left text-[13px] sm:text-sm md:text-base text-text-primary max-w-[34ch]">
        Conecto software, datos e inteligencia artificial para construir sistemas que resuelven problemas reales.
        </p>

        <div className="hero-blur-in col-start-2 col-end-6 row-start-5 self-center justify-self-end flex flex-col sm:flex-row items-end sm:items-center gap-4 xl:col-start-3 xl:col-end-5">
          <button
            type="button"
            onClick={() => scrollToSection("work", lenis)}
            className="glass3d glass3d-accent cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="glass3d-noise" aria-hidden="true" />
            <span className="glass3d-content relative z-10 text-white flex items-center gap-2">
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

          <button
            type="button"
            onClick={() => scrollToSection("contact", lenis)}
            className="glass3d cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 text-text-primary transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="glass3d-noise" aria-hidden="true" />
            <span className="glass3d-content relative z-10 flex items-center gap-2">
              Contactar
              <span className="gpu-layer inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            </span>
          </button>

          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="glass3d cursor-interact relative rounded-full text-sm font-medium px-8 py-4 text-text-primary transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="glass3d-noise" aria-hidden="true" />
            <span className="glass3d-content relative z-10">Descargar CV</span>
          </a>
        </div>
      </div>

    </section>
  );
}
