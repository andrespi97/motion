# Andrés Piñeiro — portfolio

Portfolio en español de Andrés Piñeiro Lage. Una sola página con proyectos interactivos (datos ficticios), el diagrama «Cómo funciona» dentro de cada proyecto y contacto.

El titular del héroe y el pie siguen el texto de `main` (roles Creativo / Fullstack / Fundador / Académico, y `hello@andrespineiro.com`).

Sitio previsto: [andrespi97.github.io/motion](https://andrespi97.github.io/motion/).

## Stack

- Vite, React, TypeScript
- Tailwind CSS
- GSAP y Framer Motion para la entrada del héroe
- Lenis para el scroll suave (se desactiva con `prefers-reduced-motion`)

## Cómo ejecutarlo

```bash
npm ci
npm run dev
```

El servidor de desarrollo sirve la app en `/motion/` (el `base` de Vite). Producción:

```bash
npm run build
npm run preview
```

`npm run build` ejecuta el typecheck (`tsc -b`) y genera `dist/`.

## Despliegue

GitHub Actions (`.github/workflows/pages.yml`) publica `dist/` en GitHub Pages al hacer push a `main`. El `base` de Vite es `/motion/`, la ruta de un project site `usuario.github.io/motion/`.

Las fuentes y el favicon usan ese prefijo. Una ruta absoluta `/fonts/...` o `/favicon.svg` pide el archivo en la raíz del dominio y responde 404 bajo `/motion/`.

## Contacto

- Email en el pie: hello@andrespineiro.com
- LinkedIn: https://www.linkedin.com/in/andrespineirolage
- GitHub: https://github.com/andrespi97
- CV: `public/cv/CV_Andres_Pineiro_FullStack_IA_ES.pdf`
