type MacWindowPreviewProps = {
  title: string;
  url: string;
  screenshot: string;
};

export default function MacWindowPreview({ title, url, screenshot }: MacWindowPreviewProps) {
  const displayUrl = url.replace(/^https?:\/\//, "");

  return (
    <div
      aria-hidden
      className="project-mac-preview gpu-layer pointer-events-none absolute z-30 hidden lg:block -right-8 xl:-right-10 bottom-0 w-[min(420px,42vw)]"
    >
      <div className="project-mac-preview-inner overflow-hidden rounded-xl border border-white/10 bg-[#1c1c1e] shadow-[0_24px_80px_-12px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.04)]">
        <div className="flex items-center gap-3 px-3.5 py-2.5 bg-[#2b2b2d] border-b border-black/30">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>

          <div className="min-w-0 flex-1 rounded-md bg-black/25 px-3 py-1 text-center">
            <span className="block truncate text-[11px] text-white/55 font-medium">
              {displayUrl}
            </span>
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
          <img
            src={screenshot}
            alt={`Vista previa de ${title}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/25 to-transparent" />
        </div>
      </div>
    </div>
  );
}
