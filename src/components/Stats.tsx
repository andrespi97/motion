import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 95, suffix: "+", label: "Projects Delivered" },
  { value: 200, suffix: "%", label: "Client Satisfaction" },
];

function AnimatedCounter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, target]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="bg-bg py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Editorial Divider */}
        <div className="editorial-divider mb-16 md:mb-20" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Vertical dividers between items */}
              {i > 0 && (
                <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-24 w-px bg-gradient-to-b from-transparent via-stroke/50 to-transparent" />
              )}

              {/* Number */}
              <div className="heading-xl text-6xl md:text-7xl lg:text-8xl text-text-primary mb-3 tabular-nums">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} inView={isInView} />
              </div>

              {/* Label */}
              <div className="caption-editorial text-[10px]">
                {stat.label}
              </div>

              {/* Decorative dot */}
              <div className="w-1 h-1 rounded-full bg-accent/40 mt-6 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
