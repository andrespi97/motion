import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import type { Decision, Entrada } from './router.ts'

export const REPO = resolve(import.meta.dirname, '..', '..')
export const AGENT_DIR = join(REPO, '.agent')
export const TASKS_DIR = join(REPO, '.tasks')
export const WORKTREES_DIR = resolve(REPO, '..', `${basename(REPO)}-tasks`)

export interface Tarea extends Decision {
  id: string
  titulo: string
  issue: number | null
  url: string | null
  rama: string
  worktree: string
  base: string
  creada: string
}

export function git(args: string[], cwd = REPO): string {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
}

function sinAcentos(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export function slug(s: string, max = 40): string {
  return sinAcentos(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .reduce((acc, w) => (acc && (acc + '-' + w).length > max ? acc : acc ? `${acc}-${w}` : w.slice(0, max)), '')
}

export function crearId(entrada: string, issue: number | null): string {
  if (issue !== null) return String(issue)
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getMonth() + 1)}${p(d.getDate())}-${slug(entrada, 32)}`
}

export function leerIssue(n: number): Entrada & { url: string } {
  const raw = execFileSync('gh', ['issue', 'view', String(n), '--json', 'title,body,labels,url'], {
    cwd: REPO,
    encoding: 'utf8',
  })
  const j = JSON.parse(raw) as { title: string; body: string; labels: { name: string }[]; url: string }
  return { titulo: j.title, cuerpo: j.body ?? '', etiquetas: j.labels.map((l) => l.name), url: j.url }
}

/** Archivos versionados cuyo nombre o ruta coincide con palabras del texto. */
export function archivosRelevantes(texto: string, max = 15): string[] {
  const palabras = [
    ...new Set(
      sinAcentos(texto)
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 4),
    ),
  ]
  const archivos = git(['ls-files']).split('\n').filter(Boolean)
  return archivos.filter((f) => palabras.some((w) => f.toLowerCase().includes(w))).slice(0, max)
}

export function brief(t: Tarea, e: Entrada): string {
  return `# Tarea ${t.id}: ${t.titulo}

${t.url ? `Issue: ${t.url}\n\n` : ''}## Qué se pide

${e.cuerpo.trim() || e.titulo}

## Criterios de aceptación

- El cambio cumple exactamente lo pedido arriba, sin tocar nada más.
- \`npm run build\` y \`npm run lint\` no empeoran respecto a la base.
- No se hace commit, push ni stash.
`
}

export function contexto(t: Tarea, e: Entrada): string {
  const pkg = JSON.parse(readFileSync(join(REPO, 'package.json'), 'utf8')) as {
    scripts?: Record<string, string>
  }
  const relevantes = archivosRelevantes(`${e.titulo} ${e.cuerpo}`)
  const scripts = Object.entries(pkg.scripts ?? {})
    .filter(([k]) => k !== 'task')
    .map(([k, v]) => `- \`npm run ${k}\` → \`${v}\``)
    .join('\n')
  return `# Contexto de la tarea ${t.id}

- Repo: ${basename(REPO)} (Vite + React + TypeScript)
- Worktree de trabajo: ${t.worktree}
- Rama: ${t.rama} (base ${t.base.slice(0, 7)})
- Nivel: ${t.nivel} (puntuación ${t.puntuacion}: ${t.motivos.join(', ')})
- Modelo implementador: ${t.modelo} · verificador: ${t.verificador}

## Scripts

${scripts}

## Archivos probablemente relevantes

${relevantes.length ? relevantes.map((f) => `- ${f}`).join('\n') : '- (ninguno detectado por nombre; explora src/)'}

## Reglas

- Trabaja SOLO dentro del worktree. No toques el repo principal.
- Cambio mínimo: un archivo de producción por tarea salvo que el brief diga otra cosa.
- No hagas commit, push, stash ni reset. El diff lo recoge el orquestador.
- No toques secretos ni archivos .env.
`
}

export function crearWorktree(t: Tarea): void {
  mkdirSync(WORKTREES_DIR, { recursive: true })
  git(['worktree', 'add', '-b', t.rama, t.worktree, t.base])
  const nm = join(REPO, 'node_modules')
  const destino = join(t.worktree, 'node_modules')
  if (existsSync(nm) && !existsSync(destino)) symlinkSync(nm, destino, 'dir')
}

export function dirTarea(id: string): string {
  return join(TASKS_DIR, id)
}

export function guardarTarea(t: Tarea, e: Entrada): void {
  const dir = dirTarea(t.id)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'task.json'), JSON.stringify(t, null, 2) + '\n')
  writeFileSync(join(dir, 'brief.md'), brief(t, e))
  writeFileSync(join(dir, 'context.md'), contexto(t, e))
  writeFileSync(join(dir, 'log.md'), `# Log de ${t.id}\n\n- ${t.creada} · creada · nivel ${t.nivel} · ${t.modelo}\n`)
  writeFileSync(join(dir, 'metrics.jsonl'), '')
}

export function cargarTarea(id: string): Tarea {
  const f = join(dirTarea(id), 'task.json')
  if (!existsSync(f)) throw new Error(`No existe la tarea ${id} (${f})`)
  return JSON.parse(readFileSync(f, 'utf8')) as Tarea
}

export function leer(id: string, archivo: string): string {
  return readFileSync(join(dirTarea(id), archivo), 'utf8')
}

/** Diff del worktree contra la base, incluidos archivos nuevos. */
export function diffTarea(t: Tarea): string {
  git(['add', '-A'], t.worktree)
  return execFileSync('git', ['diff', '--cached', t.base], { cwd: t.worktree, encoding: 'utf8' })
}
