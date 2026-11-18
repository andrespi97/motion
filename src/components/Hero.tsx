import { memo, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { gpuTween } from "../lib/gpuMotion";
import { HERO_GRID_CLASS } from "../utils/heroLayout";
import Noise from "./Noise";

const ROLES = ["Creativo", "Fullstack", "Fundador", "Académico"];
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

  // El ciclo de palabras y el vídeo solo se animan con el héroe en pantalla:
  // fuera de la vista no hay renders, decodificación ni GPU de fondo.
  useEffect(() => {
    const section = containerRef.current;
    const video = videoRef.current;
    if (!section) return;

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
  }, []);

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
      <div className="absolute inset-0 z-0 gpu-media overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={`${import.meta.env.BASE_URL}assets/me2-poster.jpg`}
          className="hero-video-blur gpu-layer absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-[1.02] opacity-70"
          src={`${import.meta.env.BASE_URL}assets/me2.mp4`}
        />
      </div>

      {noise}

      <div className={`relative z-10 h-full grid-rows-4 ${HERO_GRID_CLASS}`}>
        <h1
          className="hero-name hero-text-treatment col-start-1 col-span-4 row-start-1 self-start justify-self-start pt-28 md:pt-32 text-left heading-xl font-bold text-4xl md:text-6xl lg:text-[max(3.75rem,5vw)] text-text-primary select-none min-w-0"
          style={{ perspective: "1000px" }}
        >
          <NameLine chars={FIRST_NAME_CHARS} lineKey="first" />
          <NameLine chars={LAST_NAME_CHARS} lineKey="last" />
        </h1>

        <div className="col-start-2 col-span-4 row-start-3 row-span-2 self-end justify-self-end flex flex-col items-end text-right max-w-md pb-10 md:pb-14 gap-5 md:gap-6">
          <div className="hero-blur-in text-lg md:text-2xl text-text-primary flex flex-wrap items-center justify-end gap-x-3 gap-y-1 overflow-visible">
            <span className="hero-text-treatment text-text-primary shrink-0">Soy</span>
            <span className="hero-role-slot inline-flex shrink-0 items-center justify-center overflow-visible min-w-[7.5rem] sm:min-w-[8.75rem] md:min-w-[10.5rem] px-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="gpu-layer gpu-motion inline-block"
                >
                  <span className="hero-role-word hero-text-treatment text-highlight text-3xl md:text-4xl inline-block leading-[1.35] py-0.5">
                    {ROLES[roleIndex]}
                  </span>
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="hero-text-treatment text-text-primary shrink-0">con base en España.</span>
          </div>

          <p className="hero-text-treatment hero-blur-in body-refined text-sm md:text-base text-text-primary">
            Diseño interacciones digitales fluidas, prestando atención a los matices que dan vida a los sistemas.
          </p>

          <div className="hero-blur-in flex flex-col sm:flex-row items-end sm:items-start gap-4">
            <button className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.98]">
              <span className="absolute inset-0 accent-gradient" />
              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              <span className="hero-text-treatment relative z-10 text-white flex items-center gap-2">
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

            <button className="cursor-interact relative group rounded-full text-sm font-medium px-8 py-4 border border-stroke/60 bg-surface/30 backdrop-blur-sm text-text-primary transition-all hover:scale-[1.03] hover:border-accent/40 active:scale-[0.98]">
              <span className="hero-text-treatment relative z-10 flex items-center gap-2">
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
