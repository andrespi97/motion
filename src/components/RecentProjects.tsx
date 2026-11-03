import { motion } from "framer-motion";
import { ArrowRight, FileText, Megaphone, MessageCircle, Phone, type LucideIcon } from "lucide-react";

const DEMO_BASE = `${import.meta.env.BASE_URL}demos`;
const PROJECT_THUMB = "size-16 md:size-20 shrink-0";

type PortfolioProject = {
  title: string;
  category: string;
  year: string;
  number: string;
  url: string;
  description: string;
  stack: string;
  accent: string;
  icon: LucideIcon;
};

const PROJECTS: PortfolioProject[] = [
  {
    title: "Escáner de facturas",
    category: "Document AI · Sygna",
    year: "2025–2026",
    number: "01",
    url: `${DEMO_BASE}/escaner/index.html`,
    description:
      "Procesa facturas y tickets, valida los datos fiscales y prepara cada compra para su creación en el ERP.",
    stack: "Document AI · Node.js · React · PostgreSQL",
    accent: "#5F96F9",
    icon: FileText,
  },
  {
    title: "Sara · asistente IA",
    category: "RAG · Atención al cliente",
    year: "2025–2026",
    number: "02",
    url: `${DEMO_BASE}/sara/index.html`,
    description:
      "Consulta la ayuda de Sygna para responder preguntas y deriva la conversación a una persona cuando hace falta.",
    stack: "RAG · Qdrant · Tool calling · Socket.IO",
    accent: "#7866F2",
    icon: MessageCircle,
  },
  {
    title: "Charlador",
    category: "Agente de voz · Reservas",
    year: "2026",
    number: "03",
    url: `${DEMO_BASE}/charlador/index.html`,
    description:
      "Atiende llamadas de un restaurante, entiende español natural y gestiona reservas en tiempo real.",
    stack: "ElevenLabs · Twilio · FastAPI · Gemini",
    accent: "#3FB950",
    icon: Phone,
  },
  {
    title: "Agency Ads",
    category: "Agentes IA · Paid ads",
    year: "2026",
    number: "04",
    url: `${DEMO_BASE}/agency-ads/index.html`,
    description:
      "Revisa cuentas de Google y Meta Ads, propone cambios y deja la decisión de ejecución en manos de una persona.",
    stack: "Claude · Next.js · FastAPI · Supabase",
    accent: "#3E79EA",
    icon: Megaphone,
  },
];

export default function RecentProjects() {
  return (
    <section id="work" className="bg-bg py-20 md:py-32 overflow-visible">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 overflow-visible">
        <div className="editorial-divider mb-16 md:mb-20" />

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
            Demos <span className="text-highlight accent-text">interactivas</span>
          </h2>
          <p className="body-refined text-muted text-sm md:text-base">
            Prototipos con datos ficticios para explorar cómo funcionan los
            productos y las decisiones técnicas detrás de cada uno.
          </p>
        </motion.div>

        <div className="flex flex-col overflow-visible">
          {PROJECTS.map((project, i) => {
            const Icon = project.icon;

            return (
              <motion.a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                key={project.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="gpu-layer group relative flex items-start sm:items-center gap-4 sm:gap-6 md:gap-8 py-7 md:py-9 border-b border-stroke/30 hover:border-accent/20 transition-colors cursor-interact overflow-visible"
              >
                <div className="flex flex-1 min-w-0 items-start sm:items-center gap-4 sm:gap-5 md:gap-6">
                  <div className="flex items-center gap-4 sm:gap-5 md:gap-6 shrink-0 pt-1 sm:pt-0">
                    <span className="project-index select-none text-muted group-hover:text-accent transition-colors duration-300">
                      {project.number}
                    </span>

                    <div
                      className={`gpu-layer grid place-items-center overflow-hidden rounded-2xl border border-stroke/30 group-hover:border-accent/30 transition-all group-hover:scale-105 ${PROJECT_THUMB}`}
                      style={{ color: project.accent, backgroundColor: `${project.accent}1A` }}
                    >
                      <Icon aria-hidden="true" className="size-7 md:size-8" strokeWidth={1.6} />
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

                <div className="relative z-10 hidden sm:flex w-11 h-11 rounded-full border border-stroke/30 items-center justify-center shrink-0 mt-1 sm:mt-0 group-hover:bg-accent group-hover:border-accent transition-all duration-400">
                  <ArrowRight className="w-4 h-4 text-text-primary/70 -rotate-45 group-hover:rotate-0 group-hover:text-white transition-all duration-300" />
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-accent/60 to-transparent group-hover:w-full transition-all duration-700" />
              </motion.a>
            );
          })}
        </div>

        <p className="caption-editorial text-[10px] mt-6 text-muted/80">
          Todas las demos utilizan datos ficticios y no se conectan a sistemas reales.
        </p>
      </div>
    </section>
  );
}
