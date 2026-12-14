import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ARTICLES = [
  {
    title: "La física de la animación digital",
    date: "12 oct 2025",
    readTime: "5 min de lectura",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Diseñar para la computación espacial",
    date: "28 sep 2025",
    readTime: "8 min de lectura",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=1200",
  },
];

export default function FeaturedArticles() {
  return (
    <section id="articles" className="bg-bg py-16 md:py-24">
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
              <span className="caption-editorial">Escritura</span>
            </div>
            <h2 className="text-grain heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary mb-5">
              Artículos{" "}
              <span className="text-highlight accent-text">destacados</span>
            </h2>
            <p className="text-grain body-refined text-muted text-sm md:text-base max-w-md">
              Sobre diseño, ingeniería y los espacios que hay entre ambos.
            </p>
          </div>

          <div className="hidden md:inline-flex relative group cursor-interact">
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <button className="relative flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-surface/60 backdrop-blur-xl border border-stroke/40 text-text-primary text-sm font-medium transition-[color,background-color,scale] active:scale-[0.96] group-hover:bg-surface">
              Ver todos los artículos <ArrowRight strokeWidth={1.5} className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {ARTICLES.map((article, i) => {
            const colSpan = i === 0 ? "md:col-span-7" : "md:col-span-5";
            
            return (
              <motion.a
                href="#"
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className={`${colSpan} gpu-layer group relative bg-surface border border-stroke/40 rounded-3xl overflow-hidden min-h-[300px] md:min-h-[420px] lg:min-h-[500px] cursor-interact block`}
              >
                {/* Background Image */}
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  className="article-cover absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Warm tint overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Editorial corner label */}
                <div className="absolute top-6 left-6 z-10 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="caption-editorial text-white/90">{article.date}</span>
                  <span className="w-4 h-px bg-accent/60" />
                  <span className="caption-editorial text-accent">{article.readTime}</span>
                </div>

                {/* Bottom title strip */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 flex items-end justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="heading-md text-xl md:text-2xl lg:text-3xl text-white">
                    {article.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-[opacity,background-color,border-color] duration-500 group-hover:bg-accent group-hover:border-accent">
                    <ArrowRight strokeWidth={1.5} className="w-4 h-4 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover overlay with warm glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, hsl(var(--accent) / 0.08) 0%, transparent 60%)",
                  }}
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
