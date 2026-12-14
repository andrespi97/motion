import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { NAV_SECTIONS, NAV_SCROLL_OFFSET, type NavSectionId } from "../utils/scroll";

/** Lleva a la sección indicada en la URL (#work) al cargar; lo usan las demos para volver. */
export default function HashScroll() {
  const lenis = useLenis();

  useEffect(() => {
    const id = window.location.hash.slice(1) as NavSectionId;
    if (!NAV_SECTIONS.includes(id)) return;

    let cancelled = false;
    void (document.fonts?.ready ?? Promise.resolve()).then(() => {
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (cancelled || !target) return;
        if (lenis) {
          lenis.scrollTo(target, { offset: NAV_SCROLL_OFFSET, immediate: true });
        } else {
          window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY + NAV_SCROLL_OFFSET);
        }
      });
    });
    return () => {
      cancelled = true;
    };
  }, [lenis]);

  return null;
}
