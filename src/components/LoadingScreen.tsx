import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["Conceive", "Design", "Refine"];
const TOTAL_DURATION = 3200;
const DELAY_BEFORE_COMPLETE = 500;

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = timestamp - startTime.current;
      
      // Eased count (slower start, faster end)
      const rawProgress = Math.min(progress / TOTAL_DURATION, 1);
      const easedProgress = rawProgress < 0.5 
        ? 2 * rawProgress * rawProgress
        : 1 - Math.pow(-2 * rawProgress + 2, 2) / 2;
      const currentCount = Math.floor(easedProgress * 100);
      setCount(currentCount);

      // Cycle words at intervals
      const wordDuration = TOTAL_DURATION / WORDS.length;
      const currentWordIndex = Math.min(Math.floor(progress / wordDuration), WORDS.length - 1);
      setWordIndex(currentWordIndex);

      if (progress < TOTAL_DURATION) {
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setTimeout(onComplete, DELAY_BEFORE_COMPLETE);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animationFrame);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 0.98,
        filter: "blur(8px)",
        transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between overflow-hidden"
    >
      {/* Warm ambient glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(32, 80%, 55%) 0%, transparent 70%)",
        }}
      />

      {/* Top: Editorial Label */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="p-8 md:p-12 flex items-center justify-between"
      >
        <span className="caption-editorial">Portfolio — 2026</span>
        <span className="caption-editorial opacity-60">Loading experience</span>
      </motion.div>

      {/* Center: Rotating Words */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.h1
            key={wordIndex}
            initial={{ y: 40, opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -40, opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/70 select-none"
          >
            {WORDS[wordIndex]}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Bottom: Counter + Progress */}
      <div className="p-8 md:p-12 flex items-end justify-between">
        {/* Editorial diamond */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-[8px] text-accent tracking-widest"
        >
          ◆ ◆ ◆
        </motion.div>

        {/* Counter */}
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="text-7xl md:text-9xl lg:text-[10rem] font-display text-text-primary tabular-nums leading-none select-none"
          >
            {String(count).padStart(3, "0")}
          </motion.div>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="h-[2px] w-full absolute bottom-0 left-0 bg-stroke/30">
        <motion.div
          className="h-full origin-left accent-gradient"
          style={{
            transform: `scaleX(${count / 100})`,
          }}
          transition={{ duration: 0.1 }}
        />
        {/* Glowing tip */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all"
          style={{
            left: `${count}%`,
            background: "hsl(32, 80%, 55%)",
            boxShadow: "0 0 12px 4px hsl(32, 80%, 55%, 0.4)",
            opacity: count < 100 ? 1 : 0,
          }}
        />
      </div>
    </motion.div>
  );
}
