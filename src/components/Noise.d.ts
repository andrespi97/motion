import type { CSSProperties, ReactNode } from "react";

export type NoiseProps = {
  opacity?: number;
  size?: number;
  fps?: number;
  blendMode?: "normal" | "overlay" | "soft-light" | "multiply" | "screen" | "difference";
  contrast?: number;
  colored?: boolean;
  dust?: number;
  scratches?: number;
  scanlines?: number;
  flicker?: number;
  fixed?: boolean;
  zIndex?: CSSProperties["zIndex"];
  className?: string;
  style?: CSSProperties;
};

declare function Noise(props: NoiseProps): ReactNode;

export default Noise;
