import { ArrowUpRight } from "lucide-react";

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "#" },
  { name: "GitHub", href: "#" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-bg pt-20 md:pt-28 pb-8 md:pb-12 overflow-x-clip">
      <div className="relative z-10 flex flex-col items-center max-w-[1400px] mx-auto">
        <div className="editorial-divider w-[calc(100%-3rem)] mb-16 md:mb-20 mx-6" />

        <div className="text-center mb-28 px-4">
          <h2 className="heading-lg text-4xl md:text-6xl lg:text-7xl text-text-primary mb-10 overflow-visible leading-[1.05]">
            ¿Tienes un proyecto en <span className="text-highlight accent-text">mente</span>?
          </h2>
          <div className="inline-block relative group cursor-interact">
            <span className="absolute inset-[-4px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400 blur-sm" />
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <a
              href="mailto:hello@andrespineiro.com"
              className="relative flex items-center gap-3 rounded-full px-9 py-5 glass-panel text-text-primary text-lg font-medium transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              hello@andrespineiro.com
              <ArrowUpRight className="w-5 h-5 text-accent transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </div>

        <div className="w-full px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 text-sm">
          <div className="flex items-center gap-8">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="cursor-interact caption-editorial text-[11px] text-muted hover:text-accent transition-colors link-underline"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 glass-panel px-5 py-2.5 rounded-full">
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "hsl(var(--accent))" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: "hsl(var(--accent))" }}
              />
            </span>
            <span className="caption-editorial text-[10px] text-text-primary">Disponible para proyectos</span>
          </div>
        </div>

        <div className="mt-10 text-center">
          <span className="text-[10px] text-muted">
            © 2026 ANDRÉS PIÑEIRO — Todos los derechos reservados
          </span>
        </div>
      </div>
    </footer>
  );
}
