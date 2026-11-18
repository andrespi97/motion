import { appendFileSync, existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { dirTarea, TASKS_DIR } from './context.ts'

export interface Tokens {
  entrada: number
  salida: number
  cache_lectura: number
  cache_escritura: number
}

export interface Evento {
  ts: string
  task: string
  evento: 'new' | 'impl' | 'verify'
  nivel?: string
  modelo?: string
  intento?: number
  duracion_ms?: number | null
  tokens?: Tokens | null
  /** cursor-agent no expone coste: siempre null salvo que una fuente real lo dé. */
  coste_usd: number | null
  ok?: boolean
  veredicto?: 'APROBADO' | 'RECHAZADO' | 'DESCONOCIDO'
  session_id?: string | null
  /** true si se ejecutó con el agente simulado (--mock). */
  simulado?: boolean
}

export function registrar(e: Evento): void {
  appendFileSync(join(dirTarea(e.task), 'metrics.jsonl'), JSON.stringify(e) + '\n')
}

export function eventos(id: string): Evento[] {
  const f = join(dirTarea(id), 'metrics.jsonl')
  if (!existsSync(f)) return []
  return readFileSync(f, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Evento)
}

export function intentos(id: string, evento: 'impl' | 'verify'): number {
  return eventos(id).filter((e) => e.evento === evento).length
}

export function tokensDesdeUsage(u: {
  inputTokens?: number
  outputTokens?: number
  cacheReadTokens?: number
  cacheWriteTokens?: number
} | null): Tokens | null {
  if (!u || typeof u.inputTokens !== 'number' || typeof u.outputTokens !== 'number') return null
  return {
    entrada: u.inputTokens,
    salida: u.outputTokens,
    cache_lectura: u.cacheReadTokens ?? 0,
    cache_escritura: u.cacheWriteTokens ?? 0,
  }
}

export interface Resumen {
  task: string
  nivel: string
  impl: number
  verify: number
  rechazos: number
  veredicto: string
  minutos: string
  tokens: string
  coste: string
  simulado: boolean
}

const fmt = (n: number) => n.toLocaleString('es-ES')
const duracion = (ms: number) => (ms < 60000 ? `${Math.round(ms / 1000)} s` : `${(ms / 60000).toFixed(1)} min`)

export function resumir(id: string): Resumen {
  const ev = eventos(id)
  const ejec = ev.filter((e) => e.evento !== 'new')
  const verifs = ev.filter((e) => e.evento === 'verify')
  const ultimo = verifs.at(-1)?.veredicto ?? 'sin verificar'

  const dur = ejec.map((e) => e.duracion_ms)
  const durConocida = dur.every((d) => typeof d === 'number')
  const msTotal = dur.reduce<number>((a, d) => a + (d ?? 0), 0)

  const tk = ejec.map((e) => e.tokens)
  const faltanTokens = tk.filter((t) => !t).length
  const entrada = tk.reduce((a, t) => a + (t?.entrada ?? 0), 0)
  const salida = tk.reduce((a, t) => a + (t?.salida ?? 0), 0)
  const cache = tk.reduce((a, t) => a + (t?.cache_lectura ?? 0), 0)

  const costes = ejec.map((e) => e.coste_usd)
  const coste = ejec.length && costes.every((c) => typeof c === 'number')
    ? `${costes.reduce<number>((a, c) => a + (c ?? 0), 0).toFixed(2)} USD`
    : 'desconocido'

  return {
    task: id,
    nivel: ev.find((e) => e.evento === 'new')?.nivel ?? 'desconocido',
    impl: ejec.filter((e) => e.evento === 'impl').length,
    verify: verifs.length,
    rechazos: verifs.filter((e) => e.veredicto === 'RECHAZADO').length,
    veredicto: ultimo,
    minutos: !ejec.length ? '-' : `${durConocida ? '' : '≥'}${duracion(msTotal)}${durConocida ? '' : ' (parcial)'}`,
    tokens: !ejec.length
      ? '-'
      : `in ${fmt(entrada)} · out ${fmt(salida)} · cache ${fmt(cache)}${faltanTokens ? ` (+${faltanTokens} ejec. sin dato)` : ''}`,
    coste,
    simulado: ejec.some((e) => e.simulado),
  }
}

export function tareas(): string[] {
  if (!existsSync(TASKS_DIR)) return []
  return readdirSync(TASKS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(TASKS_DIR, d.name, 'task.json')))
    .map((d) => d.name)
    .sort()
}

export function informe(ids: string[]): string {
  if (!ids.length) return 'No hay tareas en .tasks/'
  const filas = ids.map(resumir)
  const lineas = filas.map(
    (r) =>
      `#${r.task}${r.simulado ? ' (simulado)' : ''}\n  nivel ${r.nivel} · implementaciones ${r.impl} · verificaciones ${r.verify} (rechazos ${r.rechazos}) · veredicto ${r.veredicto}\n  duración ${r.minutos} · tokens ${r.tokens} · coste ${r.coste}`,
  )
  return lineas.join('\n') + '\n\ncoste: cursor-agent solo devuelve tokens; el coste en € queda como desconocido.'
}
