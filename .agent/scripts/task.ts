#!/usr/bin/env -S npx tsx
/**
 * Orquestador de tareas: router de modelos, contexto por tarea,
 * verificación independiente y métricas por tarea.
 *
 *   npm run task -- new <issue#|"descripción"> [--dry-run]
 *   npm run task -- run <id> [--wait] [--aqui] [--mock]
 *   npm run task -- verify <id> [--wait] [--aqui] [--mock]
 *   npm run task -- report [id]
 *   (interno) npm run task -- exec <id> impl|verify [--mock]
 *
 *   --mock   usa .agent/scripts/mock-agent.sh en vez de cursor-agent (no gasta cuota)
 *   --aqui   ejecuta en esta terminal en vez de abrir una pestaña de herdr
 *   --wait   espera a que termine la pestaña de herdr
 */
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  AGENT_DIR,
  cargarTarea,
  crearId,
  crearWorktree,
  diffTarea,
  dirTarea,
  git,
  guardarTarea,
  leer,
  leerIssue,
  REPO,
  type Tarea,
  WORKTREES_DIR,
  brief as generarBrief,
} from './context.ts'
import {
  abrirPestana,
  cursorAgent,
  ejecutarEnPanel,
  esperarSalida,
  herdrDisponible,
  workspaceDelRepo,
} from './launch.ts'
import { informe, intentos, registrar, tareas, tokensDesdeUsage } from './metrics.ts'
import { cargarConfig, enrutar, type Entrada } from './router.ts'

const args = process.argv.slice(2)
const flags = new Set(args.filter((a) => a.startsWith('--')))
const pos = args.filter((a) => !a.startsWith('--'))
const [cmd, ...resto] = pos
const ahora = () => new Date().toISOString()
const log = (id: string, linea: string) => appendFileSync(join(dirTarea(id), 'log.md'), `- ${ahora()} · ${linea}\n`)
const MARCA = '[task:fin]'
const MOCK = flags.has('--mock')
if (MOCK) process.env.CURSOR_AGENT_BIN = join(AGENT_DIR, 'scripts', 'mock-agent.sh')
const TIMEOUT_MS = 20 * 60 * 1000

function cmdNew(): void {
  const entrada = resto.join(' ').trim()
  if (!entrada) throw new Error('Uso: task new <issue#|"descripción"> [--dry-run]')
  const issue = /^#?\d+$/.test(entrada) ? Number(entrada.replace('#', '')) : null
  const e: Entrada & { url?: string } = issue !== null ? leerIssue(issue) : { titulo: entrada, cuerpo: '', etiquetas: [] }
  const cfg = cargarConfig(join(AGENT_DIR, 'router.yaml'))
  const d = enrutar(cfg, e)
  const id = crearId(entrada, issue)
  const t: Tarea = {
    ...d,
    id,
    titulo: e.titulo,
    issue,
    url: e.url ?? null,
    rama: `task/${id}`,
    worktree: join(WORKTREES_DIR, id),
    base: git(['rev-parse', 'HEAD']),
    creada: ahora(),
  }

  console.log(`tarea:      ${t.id}${t.url ? `  (${t.url})` : ''}`)
  console.log(`título:     ${t.titulo}`)
  console.log(`puntuación: ${d.puntuacion}  [${d.motivos.join(', ')}]`)
  console.log(`nivel:      ${d.nivel} → implementa ${d.modelo} · verifica ${d.verificador}`)
  console.log(`worktree:   ${t.worktree}  (rama ${t.rama} desde ${t.base.slice(0, 7)})`)

  if (flags.has('--dry-run')) {
    console.log('\n--dry-run: no se ha creado nada. brief.md quedaría así:\n')
    console.log(generarBrief(t, e))
    return
  }
  if (existsSync(dirTarea(id))) throw new Error(`Ya existe .tasks/${id}`)
  crearWorktree(t)
  guardarTarea(t, e)
  registrar({ ts: t.creada, task: id, evento: 'new', nivel: d.nivel, modelo: d.modelo, coste_usd: null })
  console.log(`\ncreado .tasks/${id}/ (brief.md, context.md, log.md, metrics.jsonl, task.json)`)
  console.log(`siguiente: npm run task -- run ${id}`)
}

/** Abre una pestaña de herdr en el worktree y lanza `task exec` dentro. */
async function lanzar(rol: 'impl' | 'verify'): Promise<void> {
  const id = resto[0]
  if (!id) throw new Error(`Uso: task ${rol === 'impl' ? 'run' : 'verify'} <id> [--wait] [--aqui]`)
  const t = cargarTarea(id)
  const comando = `npm --prefix '${REPO}' run -s task -- exec ${id} ${rol}${MOCK ? ' --mock' : ''}`

  if (flags.has('--aqui') || !herdrDisponible()) {
    if (!flags.has('--aqui')) console.log('herdr no está disponible: ejecuto aquí mismo.')
    return cmdExec(id, rol)
  }
  const ws = workspaceDelRepo(REPO)
  const label = `${rol === 'impl' ? 'impl' : 'verif'} ${id}`.slice(0, 40)
  const { tab, pane } = abrirPestana(ws, t.worktree, label)
  ejecutarEnPanel(pane, comando)
  log(id, `${rol} lanzado en herdr ${tab} (${pane})`)
  console.log(`herdr: pestaña "${label}" ${tab}, panel ${pane}, workspace ${ws}`)
  console.log(`comando en el panel: ${comando}`)
  if (flags.has('--wait')) {
    console.log(`esperando "${MARCA} ${id} ${rol}" en ${pane}…`)
    const fin = esperarSalida(pane, `${MARCA} ${id} ${rol}`, TIMEOUT_MS)
    console.log(fin ? 'terminado.' : 'timeout esperando al panel (sigue corriendo en herdr).')
    const m = readFileSync(join(dirTarea(id), 'metrics.jsonl'), 'utf8').trim().split('\n').at(-1)
    if (fin && m) console.log(`métrica: ${m}`)
  }
}

function promptImpl(t: Tarea): string {
  return `Eres el IMPLEMENTADOR de la tarea ${t.id}. Estás en el worktree ${t.worktree}.

${leer(t.id, 'brief.md')}

${leer(t.id, 'context.md')}

Haz el cambio mínimo que cumple el brief. No hagas commit, push ni stash.
Al terminar responde con un resumen de 3 líneas como máximo de qué cambiaste.`
}

function promptVerify(t: Tarea, diff: string): string {
  return `${readFileSync(join(AGENT_DIR, 'verify.md'), 'utf8')}

---
## brief.md

${leer(t.id, 'brief.md')}

---
## Diff (base ${t.base.slice(0, 7)} → worktree)

\`\`\`diff
${diff || '(diff vacío: el implementador no cambió nada)'}
\`\`\``
}

async function cmdExec(id: string, rol: 'impl' | 'verify'): Promise<void> {
  const t = cargarTarea(id)
  const intento = intentos(id, rol) + 1
  const modelo = rol === 'impl' ? t.modelo : t.verificador
  let prompt: string
  let estadoAntes = ''
  if (rol === 'impl') {
    prompt = promptImpl(t)
  } else {
    const diff = diffTarea(t)
    writeFileSync(join(dirTarea(id), 'diff.patch'), diff)
    estadoAntes = git(['status', '--porcelain'], t.worktree)
    prompt = promptVerify(t, diff)
  }
  console.log(`[task] ${id} · ${rol} · intento ${intento} · modelo ${modelo}${MOCK ? ' (SIMULADO)' : ''} · cwd ${t.worktree}`)
  log(id, `${rol} intento ${intento} empieza con ${modelo}`)

  const r = await cursorAgent(t.worktree, modelo, prompt)
  let veredicto: 'APROBADO' | 'RECHAZADO' | 'DESCONOCIDO' | undefined
  if (rol === 'verify') {
    const m = r.texto.match(/VEREDICTO:\s*\**\s*(APROBADO|RECHAZADO)/i)
    veredicto = m ? (m[1].toUpperCase() as 'APROBADO' | 'RECHAZADO') : 'DESCONOCIDO'
    git(['add', '-A'], t.worktree)
    if (git(['status', '--porcelain'], t.worktree) !== estadoAntes) {
      log(id, 'AVISO: el verificador modificó archivos del worktree')
      console.log('AVISO: el verificador modificó archivos del worktree')
    }
    writeFileSync(join(dirTarea(id), `veredicto-${intento}.md`), r.texto + '\n')
  } else {
    writeFileSync(join(dirTarea(id), 'diff.patch'), diffTarea(t))
    writeFileSync(join(dirTarea(id), `impl-${intento}.md`), r.texto + '\n')
  }
  registrar({
    ts: ahora(),
    task: id,
    evento: rol,
    nivel: t.nivel,
    modelo,
    intento,
    duracion_ms: r.duracion_ms,
    tokens: tokensDesdeUsage(r.usage),
    coste_usd: null,
    ok: r.ok,
    veredicto,
    session_id: r.session_id,
    simulado: MOCK,
  })
  log(id, `${rol} intento ${intento} termina · ok=${r.ok}${veredicto ? ` · ${veredicto}` : ''}`)

  console.log('\n' + (r.texto || r.stderr || '(sin salida)').trim() + '\n')
  if (!r.ok) console.log(`cursor-agent salió con código ${r.exitCode}. stderr:\n${r.stderr.trim()}`)
  console.log(`${MARCA} ${id} ${rol} ${veredicto ?? (r.ok ? 'ok' : 'error')}`)
}

function cmdReport(): void {
  const ids = resto[0] ? [resto[0]] : tareas()
  console.log(informe(ids))
}

async function main(): Promise<void> {
  switch (cmd) {
    case 'new':
      return cmdNew()
    case 'run':
      return lanzar('impl')
    case 'verify':
      return lanzar('verify')
    case 'exec': {
      const [id, rol] = resto
      if (!id || (rol !== 'impl' && rol !== 'verify')) throw new Error('Uso: task exec <id> impl|verify')
      return cmdExec(id, rol)
    }
    case 'report':
      return cmdReport()
    default:
      console.log(readFileSync(new URL(import.meta.url), 'utf8').split('*/')[0].replace(/^[\s\S]*?\/\*\*/, '').replace(/^ \* ?/gm, ''))
  }
}

main().catch((e: unknown) => {
  console.error(`error: ${e instanceof Error ? e.message : String(e)}`)
  process.exit(1)
})
