import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChartNoAxesCombined,
  MessagesSquare,
  PhoneCall,
  ScanText,
  type LucideIcon,
} from "lucide-react";

const ArchitectureSection = lazy(() => import("../features/architecture/ArchitectureSection"));

const DEMO_BASE = `${import.meta.env.BASE_URL}demos`;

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
  previewImage: string;
  /** Id del proyecto en features/architecture: si existe, la fila muestra «Cómo funciona». */
  architectureId?: string;
  /** Solo si el repo o la experiencia lo fijan. */
  role?: string;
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
    icon: ScanText,
    previewImage: `${import.meta.env.BASE_URL}assets/projects/escaner-preview.png`,
    architectureId: "escaner",
    role: "Desarrollador Full Stack / IA · Siweb AI Solutions",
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
    icon: MessagesSquare,
    previewImage: `${import.meta.env.BASE_URL}assets/projects/sara-preview.png`,
    architectureId: "asistente",
    role: "Desarrollador Full Stack / IA · Siweb AI Solutions",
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
    accent: "#3FC79E",
    icon: PhoneCall,
    previewImage: `${import.meta.env.BASE_URL}assets/projects/charlador-preview.png`,
    architectureId: "charlador",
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
    icon: ChartNoAxesCombined,
    previewImage: `${import.meta.env.BASE_URL}assets/projects/agency-ads-preview.png`,
    architectureId: "agency",
  },
];

export default function RecentProjects() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="work" className="bg-bg py-20 md:py-32 overflow-visible">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 overflow-visible">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-14 md:mb-20 max-w-2xl"
        >
          <h2 className="hero-text-treatment heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary">
            Mis <span className="text-highlight accent-text">proyectos</span>
          </h2>
        </motion.div>

        <div className="flex flex-col overflow-visible">
          {PROJECTS.map((project, i) => {
            const Icon = project.icon;
            const panelId = `arch-${project.number}`;
            const isOpen = openId === project.number;

            return (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="border-b border-stroke/30 hover:border-accent/20 transition-colors overflow-visible"
              >
              <div className="relative">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex items-start sm:items-center gap-4 sm:gap-6 md:gap-8 py-7 md:py-9 cursor-interact overflow-visible ${project.architectureId ? "pr-14" : ""}`}
              >
                <div className="flex flex-1 min-w-0 items-center gap-4 sm:gap-5 md:gap-6">
                  <span className="project-index select-none text-muted group-hover:text-accent transition-colors duration-300">
                    {project.number}
                  </span>

                  <div className="flex flex-col min-w-0 flex-1 gap-2.5 md:gap-3">
                    <div className="flex min-w-0 items-center gap-2.5 md:gap-3">
                      <Icon
                        aria-hidden="true"
                        className="size-5 md:size-6 shrink-0 opacity-75 group-hover:opacity-100 transition-opacity"
                        strokeWidth={1.5}
                        style={{ color: project.accent }}
                      />
                      <h3 className="heading-md text-lg md:text-xl lg:text-2xl text-text-primary group-hover:accent-text transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="caption-editorial text-[10px]">{project.category}</span>
                      <span className="w-1 h-1 rounded-full bg-accent/40 hidden sm:block" />
                      <span className="caption-editorial text-[10px]">{project.year}</span>
                      <span className="w-1 h-1 rounded-full bg-accent/40 hidden sm:block" />
                      <span className="caption-editorial text-[10px] text-accent/80">
                        {project.stack}
                      </span>
                    </div>

                    <p className="body-refined text-muted text-sm md:text-[0.9375rem] leading-relaxed max-w-2xl">
                      {project.description}
                    </p>
                    {project.role && (
                      <p className="caption-editorial text-[10px] text-text-primary/80">{project.role}</p>
                    )}
                    <img
                      src={project.previewImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="mt-1 block w-full max-w-sm rounded-xl border border-stroke/40 bg-bg/80 object-contain outline outline-1 -outline-offset-1 outline-white/10 lg:hidden"
                    />
                  </div>
                </div>

                <div className="relative z-10 hidden sm:flex w-11 h-11 rounded-full border border-stroke/30 items-center justify-center shrink-0 mt-1 sm:mt-0 group-hover:bg-accent group-hover:border-accent transition-colors duration-300">
                  <ArrowRight strokeWidth={1.5} className="w-4 h-4 text-text-primary/70 -rotate-45 group-hover:rotate-0 group-hover:text-white transition-[color,rotate] duration-300" />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-16 top-1/2 z-20 hidden w-80 -translate-y-1/2 translate-x-2 overflow-hidden rounded-2xl border border-stroke/50 bg-bg/95 p-1 opacity-0 shadow-2xl transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 lg:block"
                >
                  <img
                    src={project.previewImage}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="block max-h-56 w-full rounded-xl object-contain outline outline-1 -outline-offset-1 outline-white/10"
                  />
                </div>

                <div className="absolute bottom-0 left-0 w-full h-px origin-left scale-x-0 bg-gradient-to-r from-accent/60 to-transparent group-hover:scale-x-100 transition-transform duration-700" />
              </a>
              {project.architectureId && (
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-start sm:items-center pt-7 sm:pt-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label="Cómo funciona"
                    title="Cómo funciona"
                    onClick={() => setOpenId(isOpen ? null : project.number)}
                    className="cursor-interact pointer-events-auto flex size-11 items-center justify-center rounded-full border border-stroke/30 text-text-primary/70 hover:bg-accent hover:border-accent hover:text-white aria-expanded:bg-accent aria-expanded:border-accent aria-expanded:text-white transition-[color,background-color,border-color,scale] duration-300 active:scale-[0.96]"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={`size-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              )}
              </div>

              {project.architectureId && (
                <>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key="arch"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <Suspense fallback={null}>
                          <ArchitectureSection projectId={project.architectureId} embedded />
                        </Suspense>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
              </motion.div>
            );
          })}
        </div>

        <p className="caption-editorial mt-6 text-muted/80">
          Todas las demos utilizan datos ficticios y no se conectan a sistemas reales.
        </p>
      </div>
    </section>
  );
}
