import type Lenis from "lenis";

export const NAV_SECTIONS = ["home", "work", "about"] as const;
export type NavSectionId = (typeof NAV_SECTIONS)[number];
export type ScrollTargetId = NavSectionId | "contact";

/** Las secciones ya llevan padding superior; Lenis además descuenta scroll-margin, así que no se suma offset. */
export const NAV_SCROLL_OFFSET = 0;

export function scrollToSection(
  id: ScrollTargetId,
  lenis?: Lenis | null,
) {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, {
      offset: NAV_SCROLL_OFFSET,
      duration: 1.35,
    });
    return;
  }

  const top =
    target.getBoundingClientRect().top +
    window.scrollY +
    NAV_SCROLL_OFFSET;

  window.scrollTo({ top, behavior: "smooth" });
}

/**
 * Posición absoluta de cada sección respecto al documento. Se cachea porque
 * leer getBoundingClientRect() en cada frame de scroll fuerza layout.
 */
export function getSectionTops(): number[] {
  return NAV_SECTIONS.map((id) => {
    const el = document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
  });
}

/** Versión sin lecturas de layout: usa las posiciones ya cacheadas. */
export function getActiveSectionIndexFromTops(
  scrollY: number,
  tops: number[],
  threshold = 120,
): number {
  for (let i = tops.length - 1; i >= 0; i--) {
    if (scrollY >= tops[i] - threshold) return i;
  }
  return 0;
}

export function getActiveSectionIndex(
  scrollY: number,
  threshold = 120,
): number {
  return getActiveSectionIndexFromTops(scrollY, getSectionTops(), threshold);
}
