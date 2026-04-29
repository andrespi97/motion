import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ENTRIES = [
  {
    title: "The Physics of Digital Animation",
    date: "Oct 12, 2025",
    readTime: "5 min read",
    number: "01",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Designing for Spatial Computing",
    date: "Sep 28, 2025",
    readTime: "8 min read",
    number: "02",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Minimalism vs Brutalism in 2026",
    date: "Aug 15, 2025",
    readTime: "4 min read",
    number: "03",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Building Fluid Interfaces",
    date: "Jul 02, 2025",
    readTime: "6 min read",
    number: "04",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Journal() {
  return (
    <section className="bg-bg py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Editorial Divider */}
        <div className="editorial-divider mb-16 md:mb-20" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-5 mb-7">
              <div className="editorial-line" />
              <span className="caption-editorial">Journal</span>
            </div>
            <h2 className="heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary tracking-tight mb-5">
              Recent{" "}
              <span className="font-display italic accent-text">thoughts</span>
            </h2>
            <p className="body-refined text-muted text-sm md:text-base max-w-md">
              Writing about design, engineering, and the spaces between them.
            </p>
          </div>

          <div className="hidden md:inline-flex relative group cursor-interact">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <button className="relative flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-surface/60 backdrop-blur-xl border border-stroke/40 text-text-primary text-sm font-medium transition-all group-hover:bg-surface">
              View all <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col">
          {ENTRIES.map((entry, i) => (
            <motion.a
              href="#"
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group relative flex items-center gap-6 md:gap-8 py-7 md:py-9 border-b border-stroke/30 hover:border-accent/20 transition-colors cursor-interact"
            >
              {/* Entry Number */}
              <span className="hidden md:block text-sm font-display text-muted/40 w-8 shrink-0 select-none group-hover:text-accent/60 transition-colors">
                {entry.number}
              </span>

              {/* Thumbnail */}
              <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 overflow-hidden rounded-2xl border border-stroke/30 group-hover:border-accent/30 transition-colors">
                <img 
                  src={entry.image} 
                  alt={entry.title} 
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  style={{ filter: "saturate(0.8)" }}
                />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg md:text-xl lg:text-2xl text-text-primary group-hover:accent-text transition-all duration-300 font-medium tracking-tight">
                    {entry.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="caption-editorial text-[10px]">{entry.date}</span>
                    <span className="w-1 h-1 rounded-full bg-accent/40" />
                    <span className="caption-editorial text-[10px]">{entry.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex w-11 h-11 rounded-full border border-stroke/30 items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-400">
                <ArrowRight className="w-4 h-4 text-muted -rotate-45 group-hover:rotate-0 group-hover:text-white transition-all duration-300" />
              </div>

              {/* Hover glow line */}
              <div className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-accent/60 to-transparent group-hover:w-full transition-all duration-700" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
