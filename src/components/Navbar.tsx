import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { cn } from "../utils";
import {
  getActiveSectionIndex,
  scrollToSection,
  type NavSectionId,
} from "../utils/scroll";
import { ArrowUpRight } from "lucide-react";
import { HERO_GRID_CLASS } from "../utils/heroLayout";

const NAV_ITEMS: { label: string; section: NavSectionId }[] = [
  { label: "Inicio", section: "home" },
  { label: "Proyectos", section: "work" },
  { label: "Arquitectura", section: "architecture" },
  { label: "Artículos", section: "articles" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const lenis = useLenis();

  const goToSection = useCallback(
    (section: NavSectionId, index: number) => {
      setActiveIndex(index);
      scrollToSection(section, lenis);
    },
    [lenis],
  );

  useLenis((instance) => {
    setScrolled(instance.scroll > 80);
    setActiveIndex(getActiveSectionIndex(instance.scroll));
  });

  useEffect(() => {
    if (lenis) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
      setActiveIndex(getActiveSectionIndex(window.scrollY));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lenis]);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`gpu-layer fixed top-0 left-0 right-0 z-50 pt-5 md:pt-7 pointer-events-none ${HERO_GRID_CLASS}`}
    >
      <div className="col-start-3 row-start-1 flex justify-center self-start pointer-events-auto">
      <div
        className={cn(
          "inline-flex items-center rounded-full border bg-surface/60 backdrop-blur-2xl px-2 py-2 transition-all duration-500",
          scrolled
            ? "border-stroke/80 shadow-lg shadow-black/30"
            : "border-white/5",
        )}
      >
        <button
          type="button"
          aria-label="Ir al inicio"
          onClick={() => goToSection("home", 0)}
          className="w-10 h-10 rounded-full relative group cursor-pointer flex items-center justify-center shrink-0 transition-transform hover:scale-110 cursor-interact"
        >
          <div className="absolute inset-0 rounded-full accent-gradient animate-gradient-shift opacity-90 group-hover:opacity-100" />
          <div className="absolute inset-[2px] rounded-full bg-bg flex items-center justify-center">
            <span className="font-bold text-sm text-text-primary leading-none mt-0.5">
              AP
            </span>
          </div>
          <div
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ boxShadow: "0 0 20px 4px hsl(var(--accent) / 0.25)" }}
          />
        </button>

        <div className="w-px h-5 bg-stroke/60 mx-2.5 hidden sm:block" />

        <div className="flex items-center gap-0.5">
          {NAV_ITEMS.map(({ label, section }, i) => (
            <button
              key={section}
              type="button"
              onClick={() => goToSection(section, i)}
              className={cn(
                "relative text-[13px] font-medium rounded-full px-4 py-2 transition-all duration-300 cursor-interact",
                i === activeIndex
                  ? "text-text-primary"
                  : "text-muted hover:text-text-primary",
              )}
            >
              {i === activeIndex && (
                <motion.div
                  layoutId="nav-pill"
                  className="gpu-layer absolute inset-0 rounded-full bg-stroke/40"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">
                {label === "Arquitectura" ? (
                  <>
                    <span className="sm:hidden">Mapa</span>
                    <span className="hidden sm:inline">{label}</span>
                  </>
                ) : (
                  label
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="w-px h-5 bg-stroke/60 mx-2.5 hidden sm:block" />

        <div className="relative group shrink-0 ml-1 sm:ml-0 cursor-interact">
          <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
          <button
            type="button"
            onClick={() => scrollToSection("contact", lenis)}
            className="relative flex items-center gap-1.5 text-[13px] font-medium rounded-full px-4 py-2 bg-bg/80 text-text-primary transition-all duration-300 group-hover:bg-bg"
          >
            <span>Contacto</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45" />
          </button>
        </div>
      </div>
      </div>
    </motion.nav>
  );
}
