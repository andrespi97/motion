/**
 * Filtro de grano + desenfoque para tipografía.
 * Se monta una sola vez en la raíz para que cualquier texto del proyecto
 * pueda referenciarlo con la clase `.text-grain` (o `.hero-text-treatment`).
 */
export default function TextGrainFilter() {
  return (
    <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
      <filter id="hero-text-finish" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="2"
          seed="8"
          result="textNoise"
        />
        <feColorMatrix in="textNoise" type="saturate" values="0" result="monoNoise" />
        <feComponentTransfer in="monoNoise" result="fineGrain">
          <feFuncA type="table" tableValues="0 0.28" />
        </feComponentTransfer>
        <feComposite
          in="fineGrain"
          in2="SourceGraphic"
          operator="in"
          result="textGrain"
        />
        <feBlend in="SourceGraphic" in2="textGrain" mode="soft-light" result="grainyText" />
        <feGaussianBlur in="grainyText" stdDeviation="0.8" />
      </filter>
    </svg>
  );
}
