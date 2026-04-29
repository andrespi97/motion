import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["Design", "Create", "Inspire"];
const TOTAL_DURATION = 2700;
const DELAY_BEFORE_COMPLETE = 400;

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = timestamp - startTime.current;
      
      // Calculate count (0 to 100)
      const currentCount = Math.min(Math.floor((progress / TOTAL_DURATION) * 100), 100);
      setCount(currentCount);

      // Cycle words every 900ms (since 2700 / 3 = 900)
      const currentWordIndex = Math.min(Math.floor(progress / 900), WORDS.length - 1);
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
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between overflow-hidden"
    >
      {/* Top Left: Portfolio Label */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="p-6 md:p-10"
      >
        <span className="text-xs text-muted uppercase tracking-[0.3em]">Portfolio</span>
      </motion.div>

      {/* Center: Rotating Words */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.h1
            key={wordIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/80"
          >
            {WORDS[wordIndex]}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Bottom Right: Counter Display */}
      <div className="absolute bottom-10 right-6 md:right-10 overflow-hidden">
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums leading-none"
        >
          {String(count).padStart(3, "0")}
        </motion.div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="h-[3px] bg-stroke/50 w-full absolute bottom-0 left-0 origin-left">
        <div
          className="h-full accent-gradient origin-left"
          style={{
            transform: `scaleX(${count / 100})`,
            boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
          }}
        />
      </div>
    </motion.div>
  );
}
