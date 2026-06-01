import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PROJECT_THUMB = "size-16 md:size-20 shrink-0";

const PROJECTS = [
  {
    title: "Automotive Motion",
    category: "Motion Design",
    year: "2026",
    number: "01",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Urban Architecture",
    category: "Photography",
    year: "2025",
    number: "02",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Human Perspective",
    category: "Branding",
    year: "2025",
    number: "03",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=200",
  },
  {
    title: "Brand Identity",
    category: "Visual Identity",
    year: "2024",
    number: "04",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
  },
];

export default function RecentProjects() {
  return (
    <section id="work" className="bg-bg py-20 md:py-32">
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
              <span className="caption-editorial">Projects</span>
            </div>
            <h2 className="heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary tracking-tight mb-5">
              Recent{" "}
              <span className="font-display italic accent-text">projects</span>
            </h2>
            <p className="body-refined text-muted text-sm md:text-base max-w-md">
              A snapshot of recent work — from concept to launch, each one a
              study in form, function, and feeling.
            </p>
          </div>

          <div className="hidden md:inline-flex relative group cursor-interact">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <button className="relative flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-surface/60 backdrop-blur-xl border border-stroke/40 text-text-primary text-sm font-medium transition-all group-hover:bg-surface">
              View all projects <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* Projects */}
        <div className="flex flex-col">
          {PROJECTS.map((project, i) => (
            <motion.a
              href="#"
              key={project.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="gpu-layer group relative flex items-center gap-4 sm:gap-6 md:gap-8 py-7 md:py-9 border-b border-stroke/30 hover:border-accent/20 transition-colors cursor-interact"
            >
              {/* Number + thumbnail + title share one vertical axis */}
              <div className="flex flex-1 min-w-0 items-center gap-4 sm:gap-5 md:gap-6">
                <span
                  className={`font-display italic select-none tabular-nums leading-none text-muted group-hover:text-accent transition-colors duration-300 flex items-center justify-center ${PROJECT_THUMB} text-[4rem] md:text-[5rem]`}
                >
                  {project.number}
                </span>

                <div className={`gpu-layer overflow-hidden rounded-2xl border border-stroke/30 group-hover:border-accent/30 transition-colors ${PROJECT_THUMB}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="project-thumb w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-col justify-center min-w-0 flex-1">
                  <h3 className="text-lg md:text-xl lg:text-2xl text-text-primary group-hover:accent-text transition-all duration-300 font-medium tracking-tight">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="caption-editorial text-[10px]">{project.category}</span>
                    <span className="w-1 h-1 rounded-full bg-accent/40" />
                    <span className="caption-editorial text-[10px]">{project.year}</span>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex w-11 h-11 rounded-full border border-stroke/30 items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-400">
                <ArrowRight className="w-4 h-4 text-text-primary/70 -rotate-45 group-hover:rotate-0 group-hover:text-white transition-all duration-300" />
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
