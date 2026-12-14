export type PlaybackTier = "still" | "light" | "full";

/** still: movimiento reducido (póster, sin vídeo). light: móvil. full: escritorio. */
export function readPlaybackTier(): PlaybackTier {
  if (typeof window === "undefined") return "full";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "still";
  if (window.matchMedia("(max-width: 767px)").matches) return "light";
  return "full";
}
