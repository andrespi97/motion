import { useEffect, useState, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";

const LENIS_OPTIONS = {
  autoRaf: true,
  lerp: 0.12,
  smoothWheel: true,
  wheelMultiplier: 1,
  syncTouch: false,
} as const;

const prefersReducedMotion = () =>
  typeof window === "undefined" ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  // Se lee en el primer render para no desmontar y volver a montar el árbol
  // entero (héroe, vídeo y animación de entrada) cuando el efecto arranca.
  const [enabled, setEnabled] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setEnabled(!media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  if (!enabled) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      {children}
    </ReactLenis>
  );
}
