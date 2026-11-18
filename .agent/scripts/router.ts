import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

export type Nivel = 'rapido' | 'medio' | 'fuerte'

export interface Regla {
  nombre: string
  patron?: string
  etiquetas?: string[]
  minCaracteres?: number
  puntos: number
}

export interface RouterConfig {
  base: number
  umbrales: { medio: number; fuerte: number }
  niveles: Record<Nivel, { modelo: string; descripcion?: string }>
  verificador: { modelo: string; alternativo: string }
  reglas: Regla[]
}

export interface Entrada {
  titulo: string
  cuerpo: string
  etiquetas: string[]
}

export interface Decision {
  puntuacion: number
  nivel: Nivel
  modelo: string
  verificador: string
  motivos: string[]
}

export function cargarConfig(ruta: string): RouterConfig {
  const cfg = parse(readFileSync(ruta, 'utf8')) as RouterConfig
  for (const n of ['rapido', 'medio', 'fuerte'] as const) {
    if (!cfg.niveles?.[n]?.modelo) throw new Error(`router.yaml: falta niveles.${n}.modelo`)
  }
  if (!cfg.verificador?.modelo || !cfg.verificador?.alternativo) {
    throw new Error('router.yaml: falta verificador.modelo o verificador.alternativo')
  }
  return cfg
}

export function enrutar(cfg: RouterConfig, e: Entrada): Decision {
  const texto = `${e.titulo}\n${e.cuerpo}`
  const etiquetas = e.etiquetas.map((l) => l.toLowerCase())
  let puntuacion = cfg.base
  const motivos = [`base ${cfg.base}`]

  for (const r of cfg.reglas ?? []) {
    const porPatron = r.patron ? new RegExp(r.patron, 'i').test(texto) : false
    const porEtiqueta = r.etiquetas ? r.etiquetas.some((l) => etiquetas.includes(l.toLowerCase())) : false
    const porLongitud = r.minCaracteres ? texto.length >= r.minCaracteres : false
    if (porPatron || porEtiqueta || porLongitud) {
      puntuacion += r.puntos
      motivos.push(`${r.nombre} ${r.puntos >= 0 ? '+' : ''}${r.puntos}`)
    }
  }

  const nivel: Nivel =
    puntuacion >= cfg.umbrales.fuerte ? 'fuerte' : puntuacion >= cfg.umbrales.medio ? 'medio' : 'rapido'
  const modelo = cfg.niveles[nivel].modelo
  const verificador = cfg.verificador.modelo === modelo ? cfg.verificador.alternativo : cfg.verificador.modelo
  return { puntuacion, nivel, modelo, verificador, motivos }
}
