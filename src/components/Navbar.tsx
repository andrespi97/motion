import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { cn } from "../utils";
import {
  getActiveSectionIndexFromTops,
  getSectionTops,
  scrollToSection,
  type NavSectionId,
} from "../utils/scroll";
import { ArrowUpRight } from "lucide-react";
import { HERO_GRID_CLASS, UI_MAX_WIDTH } from "../utils/heroLayout";

const NAV_ITEMS: { label: string; section: NavSectionId }[] = [
  { label: "Inicio", section: "home" },
  { label: "Proyectos", section: "work" },
  { label: "Sobre mí", section: "about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const lenis = useLenis();

  const topsRef = useRef<number[]>([]);
  const stateRef = useRef({ scrolled: false, active: 0 });
  const refreshRef = useRef(0);

  /** Recalcula las posiciones fuera del frame de scroll (resize, fuentes, secciones lazy). */
  const refreshTops = useCallback(() => {
    if (refreshRef.current) return;
    refreshRef.current = requestAnimationFrame(() => {
      refreshRef.current = 0;
      topsRef.current = getSectionTops();
    });
  }, []);

  const sync = useCallback((scrollY: number) => {
    if (topsRef.current.length === 0) topsRef.current = getSectionTops();

    const prev = stateRef.current;
    const nextScrolled = scrollY > 80;
    const nextActive = getActiveSectionIndexFromTops(scrollY, topsRef.current);

    if (nextScrolled !== prev.scrolled) {
      prev.scrolled = nextScrolled;
      setScrolled(nextScrolled);
    }
    if (nextActive !== prev.active) {
      prev.active = nextActive;
      setActiveIndex(nextActive);
    }
  }, []);

  const goToSection = useCallback(
    (section: NavSectionId, index: number) => {
      setActiveIndex(index);
      stateRef.current.active = index;
      scrollToSection(section, lenis);
    },
    [lenis],
  );

  useLenis((instance) => {
    sync(instance.scroll);
  });

  useEffect(() => {
    if (lenis) return;

    const handleScroll = () => {
      sync(window.scrollY);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lenis, sync]);

  useEffect(() => {
    refreshTops();
    void document.fonts?.ready.then(refreshTops);

    // Las secciones lazy (arquitectura) y el cambio de alturas del layout
    // mueven los offsets: se recalculan solo cuando el documento cambia.
    const observer = new ResizeObserver(refreshTops);
    observer.observe(document.body);
    window.addEventListener("resize", refreshTops, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", refreshTops);
      if (refreshRef.current) cancelAnimationFrame(refreshRef.current);
    };
  }, [refreshTops]);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="gpu-layer fixed inset-x-0 top-0 z-50 pointer-events-none"
    >
      <div className={`${UI_MAX_WIDTH} ${HERO_GRID_CLASS} pt-5 md:pt-7`}>
      <div className="col-span-full row-start-1 flex justify-center self-start pointer-events-auto sm:justify-self-end xl:col-start-3 xl:col-end-5">
      <div
        className={cn(
          "glass3d inline-flex items-center rounded-full border px-2 py-2 transition-colors duration-500",
          scrolled ? "border-accent/50" : "border-accent/20",
        )}
      >
        <span className="glass3d-noise" aria-hidden="true" />
        <div className="glass3d-content flex items-center">
          <div className="flex items-center gap-0.5">
            {NAV_ITEMS.map(({ label, section }, i) => (
              <button
                key={section}
                type="button"
                onClick={() => goToSection(section, i)}
                className={cn(
                  "relative whitespace-nowrap text-[13px] font-medium rounded-full px-3 sm:px-4 py-2 min-h-10 transition-[color,background-color,scale] duration-300 active:scale-[0.96] cursor-interact",
                  i === activeIndex
                    ? "text-text-primary"
                    : "text-text-primary/80 hover:text-text-primary",
                )}
              >
                {i === activeIndex && (
                  <motion.div
                    layoutId="nav-pill"
                    className="gpu-layer absolute inset-0 rounded-full bg-accent/45 shadow-[inset_0_0_0_1px_hsl(var(--accent-warm)/0.45)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-stroke/60 mx-2.5 hidden sm:block" />

          <div className="relative group shrink-0 ml-2 sm:ml-0 cursor-interact">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <button
              type="button"
              onClick={() => scrollToSection("contact", lenis)}
              className="relative flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium rounded-full px-3 sm:px-4 py-2 min-h-10 bg-bg/80 text-text-primary transition-[color,background-color,scale] duration-300 active:scale-[0.96] group-hover:bg-bg"
            >
              <span>Contacto</span>
              <ArrowUpRight strokeWidth={1.5} className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </div>
      </div>
      </div>
    </motion.nav>
  );
}
