import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    title: "Automotive Motion",
    category: "Motion Design",
    year: "2026",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Urban Architecture",
    category: "Photography",
    year: "2025",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Human Perspective",
    category: "Branding",
    year: "2025",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Brand Identity",
    category: "Visual Identity",
    year: "2024",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
  },
];

export default function SelectedWorks() {
  return (
    <section className="bg-bg py-16 md:py-24">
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
              <span className="caption-editorial">Selected Work</span>
            </div>
            <h2 className="heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary tracking-tight mb-5">
              Featured{" "}
              <span className="font-display italic accent-text">projects</span>
            </h2>
            <p className="body-refined text-muted text-sm md:text-base max-w-md">
              A selection of projects I've worked on, from concept to launch —
              each one a study in form, function, and feeling.
            </p>
          </div>

          <div className="hidden md:inline-flex relative group cursor-interact">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <button className="relative flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-surface/60 backdrop-blur-xl border border-stroke/40 text-text-primary text-sm font-medium transition-all group-hover:bg-surface">
              View all work <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, i) => {
            const colSpan = i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5";
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className={`${colSpan} group relative bg-surface border border-stroke/40 rounded-3xl overflow-hidden min-h-[300px] md:min-h-[420px] lg:min-h-[500px] cursor-interact`}
              >
                {/* Background Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  style={{ filter: "saturate(0.85) contrast(1.05)" }}
                />
                
                {/* Warm tint overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Editorial corner label */}
                <div className="absolute top-6 left-6 z-10 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="caption-editorial text-white/70">{project.category}</span>
                  <span className="w-4 h-px bg-accent/60" />
                  <span className="caption-editorial text-accent/80">{project.year}</span>
                </div>

                {/* Bottom title strip */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 flex items-end justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl md:text-2xl lg:text-3xl text-white font-display italic tracking-tight">
                    {project.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:bg-accent group-hover:border-accent">
                    <ArrowRight className="w-4 h-4 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover overlay with warm glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, hsl(32, 80%, 55%, 0.08) 0%, transparent 60%)",
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
