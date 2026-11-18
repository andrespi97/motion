import { execFileSync, spawn } from 'node:child_process'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'

// ───────────── herdr ─────────────

function herdr(args: string[]): Record<string, unknown> {
  const out = execFileSync('herdr', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  // Algunos subcomandos (p. ej. `pane run`) no imprimen nada al ir bien.
  return out ? (JSON.parse(out) as Record<string, unknown>) : {}
}

export function herdrDisponible(): boolean {
  try {
    const s = execFileSync('herdr', ['status', 'server'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    return /status:\s*running/.test(s)
  } catch {
    return false
  }
}

interface Workspace {
  workspace_id: string
  label: string
}

/** Workspace de herdr con el nombre del repo; si no existe, lo crea sin robar el foco. */
export function workspaceDelRepo(repo: string): string {
  const r = herdr(['workspace', 'list']).result as { workspaces: Workspace[] }
  const ws = r.workspaces.find((w) => w.label === basename(repo))
  if (ws) return ws.workspace_id
  const c = herdr(['workspace', 'create', '--cwd', repo, '--label', basename(repo), '--no-focus']).result as {
    workspace: { workspace_id: string }
  }
  return c.workspace.workspace_id
}

/** Abre una pestaña nueva (sin foco) y devuelve el id de su panel raíz. */
export function abrirPestana(workspace: string, cwd: string, label: string): { tab: string; pane: string } {
  const r = herdr(['tab', 'create', '--workspace', workspace, '--cwd', cwd, '--label', label, '--no-focus'])
    .result as { tab: { tab_id: string }; root_pane: { pane_id: string } }
  return { tab: r.tab.tab_id, pane: r.root_pane.pane_id }
}

export function ejecutarEnPanel(pane: string, comando: string): void {
  herdr(['pane', 'run', pane, comando])
}

export function esperarSalida(pane: string, texto: string, timeoutMs: number): boolean {
  try {
    execFileSync(
      'herdr',
      ['pane', 'wait-output', pane, '--match', texto, '--source', 'recent-unwrapped', '--timeout', String(timeoutMs)],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    )
    return true
  } catch {
    return false
  }
}

// ───────────── cursor-agent ─────────────

export interface ResultadoAgente {
  ok: boolean
  texto: string
  duracion_ms: number
  session_id: string | null
  usage: { inputTokens?: number; outputTokens?: number; cacheReadTokens?: number; cacheWriteTokens?: number } | null
  exitCode: number | null
  stderr: string
}

/** Binario a usar: CURSOR_AGENT_BIN (p. ej. .agent/scripts/mock-agent.sh) o cursor-agent real. */
export function binAgente(): string {
  return process.env.CURSOR_AGENT_BIN ?? 'cursor-agent'
}

/**
 * cursor-agent en modo no interactivo:
 *   cursor-agent -p --output-format json --force --trust --model <m> "<prompt>"
 * La salida JSON trae `usage` (tokens) pero no coste.
 */
export function cursorAgent(cwd: string, modelo: string, prompt: string): Promise<ResultadoAgente> {
  const inicio = Date.now()
  const args = ['-p', '--output-format', 'json', '--force', '--trust', '--model', modelo, prompt]
  const env = { ...process.env, PATH: `${join(homedir(), '.local', 'bin')}:${process.env.PATH ?? ''}` }
  return new Promise((ok) => {
    const p = spawn(binAgente(), args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] })
    let out = ''
    let err = ''
    const latido = setInterval(() => {
      process.stdout.write(`  … ${Math.round((Date.now() - inicio) / 1000)} s\n`)
    }, 20000)
    p.stdout.on('data', (d) => (out += String(d)))
    p.stderr.on('data', (d) => (err += String(d)))
    p.on('close', (code) => {
      clearInterval(latido)
      const linea = out.trim().split('\n').filter(Boolean).pop() ?? ''
      try {
        const j = JSON.parse(linea) as {
          is_error?: boolean
          result?: string
          duration_ms?: number
          session_id?: string
          usage?: ResultadoAgente['usage']
        }
        ok({
          ok: code === 0 && !j.is_error,
          texto: j.result ?? '',
          duracion_ms: j.duration_ms ?? Date.now() - inicio,
          session_id: j.session_id ?? null,
          usage: j.usage ?? null,
          exitCode: code,
          stderr: err,
        })
      } catch {
        ok({
          ok: false,
          texto: out,
          duracion_ms: Date.now() - inicio,
          session_id: null,
          usage: null,
          exitCode: code,
          stderr: err,
        })
      }
    })
  })
}
