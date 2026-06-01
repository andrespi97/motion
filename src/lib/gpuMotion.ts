import gsap from 'gsap';

/** Prefer GPU compositing for transform-based tweens (GSAP → translate3d). */
export function initGpuMotion() {
  gsap.config({
    force3D: true,
    nullTargetWarn: false,
  });
}

export const gpuTween = { force3D: true as const };
