/** Ancho máximo de la UI: el de un MacBook (1440 px), para que el grid no crezca sin límite. */
export const UI_MAX_WIDTH = "mx-auto w-full max-w-[1440px]";

/** Padding horizontal compartido por navbar y hero para que las columnas coincidan. */
export const HERO_GRID_PADDING = "px-6 md:px-10 lg:px-16";

/** Grid base de 5 columnas que comparten navbar y hero. */
export const HERO_GRID_CLASS = `grid grid-cols-5 ${HERO_GRID_PADDING}`;
