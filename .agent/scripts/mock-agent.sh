#!/usr/bin/env bash
# Sustituto de cursor-agent para probar el orquestador SIN gastar cuota.
# Acepta los mismos argumentos (-p --output-format json --force --trust --model <m> "<prompt>")
# e imprime una línea JSON con la forma de cursor-agent: type, is_error, result, duration_ms, session_id, usage.
#   - Si el prompt es del IMPLEMENTADOR: añade una sección "Desarrollo" al README.md del cwd (el worktree).
#   - Si es del VERIFICADOR: comprueba que el diff toca README.md y emite APROBADO o RECHAZADO.
# MOCK_VEREDICTO=RECHAZADO fuerza un rechazo para probar el bucle de reintento.
set -euo pipefail
modelo="desconocido"; prompt=""
while [ $# -gt 0 ]; do
  case "$1" in
    --model) modelo="$2"; shift 2 ;;
    -p|--force|--trust) shift ;;
    --output-format) shift 2 ;;
    *) prompt="$1"; shift ;;
  esac
done
inicio=$(date +%s)
sleep 1
if printf '%s' "$prompt" | grep -q "VERIFICADOR"; then
  if printf '%s' "$prompt" | grep -q "+++ b/README.md"; then v="${MOCK_VEREDICTO:-APROBADO}"; else v="RECHAZADO"; fi
  marca="✓"; [ "$v" = "RECHAZADO" ] && marca="✗"
  res="[mock ${modelo}] BUILD: ok (simulado)\nLINT: ok (simulado)\nCRITERIOS:\n${marca} README.md tiene la sección Desarrollo\nVEREDICTO: ${v}"
  [ "$v" = "RECHAZADO" ] && res="${res}\nMOTIVOS: el diff no añade la sección pedida"
  tin=1800; tout=120
else
  if ! grep -q "^## Desarrollo" README.md 2>/dev/null; then
    printf '\n## Desarrollo\n\n```bash\nnpm install\nnpm run dev\n```\n' >> README.md
  fi
  res="[mock ${modelo}] Añadida la sección Desarrollo a README.md."
  tin=2400; tout=310
fi
dur=$(( ($(date +%s) - inicio) * 1000 ))
printf '{"type":"result","subtype":"success","is_error":false,"duration_ms":%d,"result":"%s","session_id":"mock-%s","usage":{"inputTokens":%d,"outputTokens":%d,"cacheReadTokens":0,"cacheWriteTokens":0}}\n' \
  "$dur" "$res" "$(date +%s)" "$tin" "$tout"
