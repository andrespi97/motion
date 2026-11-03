import type Lenis from "lenis";

export const NAV_SECTIONS = ["home", "work", "architecture", "articles"] as const;
export type NavSectionId = (typeof NAV_SECTIONS)[number];
export type ScrollTargetId = NavSectionId | "contact";

/** Offset for fixed navbar (px) */
export const NAV_SCROLL_OFFSET = -96;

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

export function getActiveSectionIndex(
  scrollY: number,
  threshold = 120,
): number {
  for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
    const el = document.getElementById(NAV_SECTIONS[i]);
    if (!el) continue;

    const top = el.getBoundingClientRect().top + scrollY;
    if (scrollY >= top - threshold) return i;
  }
  return 0;
}
