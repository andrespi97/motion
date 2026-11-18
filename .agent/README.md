# Orquestador de tareas de agentes

Prototipo local para lanzar agentes de Cursor por tarea, con:

1. **Router por complejidad** (`router.yaml`, `scripts/router.ts`): puntúa título y cuerpo de la tarea con reglas y elige nivel `rapido` / `medio` / `fuerte` y su modelo.
2. **Contexto por tarea** (`scripts/context.ts`): cada tarea tiene `.tasks/<id>/` (brief.md, context.md, log.md, metrics.jsonl, task.json) y un git worktree propio en `../motion-tasks/<id>` (rama `task/<id>`). El árbol principal no se toca.
3. **Verificador independiente** (`verify.md`): otro modelo, sin la conversación del implementador; solo ve brief, diff y el worktree. Termina con `VEREDICTO: APROBADO|RECHAZADO`.
4. **Métricas por tarea** (`scripts/metrics.ts`): una línea JSON por ejecución en `metrics.jsonl`; `report` las agrega por tarea (tokens, duración, intentos, veredicto). El coste queda `desconocido`: cursor-agent da tokens, no coste.

herdr (`scripts/launch.ts`) abre una pestaña sin foco por ejecución en el workspace `motion`. Si el servidor de herdr no está corriendo, o con `--aqui`, se ejecuta en la terminal actual.

## Comandos

```bash
npm run task -- new "descripción" [--dry-run]   # o: new 12 (issue de GitHub vía gh)
npm run task -- run <id> [--wait] [--aqui] [--mock]
npm run task -- verify <id> [--wait] [--aqui] [--mock]
npm run task -- report [id]
npx tsc --noEmit -p .agent/tsconfig.json        # comprobar los scripts
```

Flujo: `new` → `run` → `verify` → si RECHAZADO, `run` otra vez (intento 2) → `verify` → `report`.
El commit y el PR los haces tú desde el worktree; el orquestador no hace commit, push ni stash.

## Modo simulado (sin cuota)

`--mock` sustituye cursor-agent por `scripts/mock-agent.sh`, que imprime un JSON con la forma real
(`result`, `duration_ms`, `usage`) y añade una sección al README del worktree. También vale
`CURSOR_AGENT_BIN=/ruta/a/otro-script`. `MOCK_VEREDICTO=RECHAZADO` fuerza un rechazo (solo con `--aqui`,
porque la pestaña de herdr no hereda esa variable).

Ejemplo real de una tarea simulada completa en `ejemplos/1113-anadir-seccion-desarrollo-al/`.

## Pasar a modo real

1. Quita `--mock` (y no definas `CURSOR_AGENT_BIN`). Se usará `cursor-agent -p --output-format json --force --trust --model <m> "<prompt>"`, que **gasta cuota de Cursor**.
2. Comprueba que los modelos de `router.yaml` existen en tu cuenta (`cursor-agent models`; no se ha ejecutado durante el prototipo).
3. Empieza con una tarea pequeña de nivel `rapido` y revisa `report`.
