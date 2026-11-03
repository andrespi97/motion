import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MacWindowPreview from "./MacWindowPreview";

const PROJECT_THUMB = "size-16 md:size-20 shrink-0";

const PROJECTS = [
  {
    title: "Sygna",
    category: "SaaS · Gestión empresarial",
    year: "2024",
    number: "01",
    url: "https://sygna.es",
    image: "https://sygna.es/assets/logo-corto-DZy_97z5.png",
    preview: "/assets/projects/sygna-preview.png",
    imageFit: "contain" as const,
    description:
      "Plataforma de gestión para pymes y autónomos: facturación electrónica, Verifactu, control horario, contabilidad, tesorería y RRHH en un solo producto.",
    stack: "React · TypeScript · API",
  },
  {
    title: "Bassoon",
    category: "App web · CRM",
    year: "2025",
    number: "02",
    url: "https://bassoon.pages.dev",
    image: "https://bassoon.pages.dev/apple-touch-icon.png",
    preview: "/assets/projects/bassoon-preview.png",
    imageFit: "cover" as const,
    description:
      "Plataforma de productividad para distribuidores con CRM, plantillas de mensajes y recursos en vídeo para gestionar contactos y cerrar más ventas.",
    stack: "React · Vite · Cloudflare",
  },
];

export default function RecentProjects() {
  return (
    <section id="work" className="bg-bg py-20 md:py-32 overflow-visible">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 overflow-visible">
        {/* Editorial Divider */}
        <div className="editorial-divider mb-16 md:mb-20" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-14 md:mb-20 max-w-2xl"
        >
          <div className="flex items-center gap-5 mb-7">
            <div className="editorial-line" />
            <span className="caption-editorial">Proyectos</span>
          </div>
          <h2 className="heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary mb-5">
            Apps web{" "}
            <span className="text-highlight accent-text">en producción</span>
          </h2>
          <p className="body-refined text-muted text-sm md:text-base">
            Aplicaciones reales que he desarrollado — cada una con su contexto,
            stack y rol, para que puedas valorar el trabajo sin tener que entrar
            en cada sitio.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="flex flex-col overflow-visible">
          {PROJECTS.map((project, i) => (
            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              key={project.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="gpu-layer group relative flex items-start sm:items-center gap-4 sm:gap-6 md:gap-8 py-7 md:py-9 border-b border-stroke/30 hover:border-accent/20 transition-colors cursor-interact overflow-visible lg:pr-[min(460px,46vw)]"
            >
              <MacWindowPreview
                title={project.title}
                url={project.url}
                screenshot={project.preview}
              />

              <div className="flex flex-1 min-w-0 items-start sm:items-center gap-4 sm:gap-5 md:gap-6">
                <div className="flex items-center gap-4 sm:gap-5 md:gap-6 shrink-0 pt-1 sm:pt-0">
                  <span className="project-index select-none text-muted group-hover:text-accent transition-colors duration-300">
                    {project.number}
                  </span>

                  <div
                    className={`gpu-layer overflow-hidden rounded-2xl border border-stroke/30 group-hover:border-accent/30 transition-colors bg-white ${PROJECT_THUMB}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className={`project-thumb w-full h-full transition-transform duration-500 group-hover:scale-110 ${
                        project.imageFit === "contain" ? "object-contain p-2.5" : "object-cover"
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center min-w-0 flex-1 gap-2.5 md:gap-3">
                  <div>
                  <h3 className="heading-md text-lg md:text-xl lg:text-2xl text-text-primary group-hover:accent-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2">
                      <span className="caption-editorial text-[10px]">{project.category}</span>
                      <span className="w-1 h-1 rounded-full bg-accent/40 hidden sm:block" />
                      <span className="caption-editorial text-[10px]">{project.year}</span>
                      <span className="w-1 h-1 rounded-full bg-accent/40 hidden sm:block" />
                      <span className="caption-editorial text-[10px] text-accent/80">
                        {project.stack}
                      </span>
                    </div>
                  </div>

                  <p className="body-refined text-muted text-sm md:text-[0.9375rem] leading-relaxed max-w-2xl">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="relative z-40 hidden sm:flex w-11 h-11 rounded-full border border-stroke/30 items-center justify-center shrink-0 mt-1 sm:mt-0 group-hover:bg-accent group-hover:border-accent transition-all duration-400">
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
