import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ENTRIES = [
  {
    title: "The Physics of Digital Animation",
    date: "Oct 12, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Designing for Spatial Computing",
    date: "Sep 28, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Minimalism vs Brutalism in 2026",
    date: "Aug 15, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Building Fluid Interfaces",
    date: "Jul 02, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Journal
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight mb-4">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            <p className="text-muted text-sm md:text-base">
              Writing about design, engineering, and the spaces between them.
            </p>
          </div>

          <div className="hidden md:inline-flex relative group">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <button className="relative flex items-center gap-2 rounded-full px-6 py-3 bg-surface text-text-primary text-sm transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-4">
          {ENTRIES.map((entry, i) => (
            <motion.a
              href="#"
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors cursor-pointer"
            >
              {/* Image */}
              <div className="w-full sm:w-24 h-48 sm:h-24 shrink-0 overflow-hidden rounded-[28px] sm:rounded-full">
                <img 
                  src={entry.image} 
                  alt={entry.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="flex-1 px-2 sm:px-4 py-2 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-xs text-muted mb-2">
                  <span>{entry.date}</span>
                  <span className="w-1 h-1 rounded-full bg-stroke" />
                  <span>{entry.readTime}</span>
                </div>
                <h3 className="text-xl md:text-2xl text-text-primary group-hover:text-accent transition-colors">
                  {entry.title}
                </h3>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex w-12 h-12 rounded-full border border-stroke items-center justify-center shrink-0 mr-2 group-hover:bg-text-primary group-hover:text-bg group-hover:border-transparent transition-all">
                <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
