import { useEffect, useState, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";

const LENIS_OPTIONS = {
  autoRaf: true,
  lerp: 0.12,
  smoothWheel: true,
  wheelMultiplier: 1,
} as const;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(!media.matches);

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
