import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    role: "Desarrollador Full Stack / IA",
    org: "Siweb AI Solutions SL",
    when: "ene 2026 – nov 2026",
    points: [
      "Plataforma multi-tenant con routing de modelos",
      "Agente SQL sobre datos de negocio",
      "Asistente RAG Sara en producción",
      "Escáner de facturas con Document AI",
    ],
  },
  {
    role: "Desarrollador de Software",
    org: "Innatial Developers S.L.",
    when: "may–jun 2025",
    points: ["Symfony/PHP, JavaScript"],
  },
] as const;

const EDUCATION = [
  { title: "Técnico Superior DAM", place: "CPR Cebem", when: "2025" },
  { title: "Técnico Superior en Comercio Internacional", place: "IES A Guía", when: "2020" },
] as const;

const STACK = [
  ["Lenguajes y web", "TypeScript, React, Next.js, Node.js"],
  ["Backend", "Python, FastAPI"],
  ["IA", "LLMs, RAG, Qdrant, tool calling"],
  ["Plataforma", "Docker, Kubernetes, Flux (GitOps), Helm, Prometheus/Grafana"],
  ["Datos", "PostgreSQL, Supabase"],
] as const;

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-bg py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-14 md:mb-20 max-w-2xl"
        >
          <h2 className="heading-lg text-4xl md:text-5xl lg:text-7xl text-text-primary">
            Sobre <span className="text-highlight accent-text">mí</span>
          </h2>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="caption-editorial text-[11px] text-accent mb-6">Experiencia</h3>
              <ol className="flex flex-col gap-8">
                {EXPERIENCE.map((job) => (
                  <li key={job.org} className="border-t border-stroke/40 pt-6">
                    <p className="heading-md text-xl md:text-2xl text-text-primary">{job.role}</p>
                    <p className="mt-2 text-sm text-muted">
                      {job.org}
                      <span className="mx-2 text-accent/50" aria-hidden="true">
                        ·
                      </span>
                      <time>{job.when}</time>
                    </p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {job.points.map((point) => (
                        <li key={point} className="body-refined text-sm md:text-[0.9375rem] text-text-primary/90">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="caption-editorial text-[11px] text-accent mb-6">Formación</h3>
              <ul className="flex flex-col gap-5 border-t border-stroke/40 pt-6">
                {EDUCATION.map((item) => (
                  <li key={item.title}>
                    <p className="text-text-primary">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {item.place}
                      <span className="mx-2 text-accent/50" aria-hidden="true">
                        ·
                      </span>
                      {item.when}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-12">
            <div>
              <h3 className="caption-editorial text-[11px] text-accent mb-6">Stack</h3>
              <dl className="flex flex-col gap-5 border-t border-stroke/40 pt-6">
                {STACK.map(([label, value]) => (
                  <div key={label}>
                    <dt className="caption-editorial text-[10px] text-muted">{label}</dt>
                    <dd className="mt-1.5 text-text-primary text-sm md:text-base">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="caption-editorial text-[11px] text-accent mb-6">Idiomas</h3>
              <p className="border-t border-stroke/40 pt-6 text-text-primary">
                Español y gallego nativos, inglés C1.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
