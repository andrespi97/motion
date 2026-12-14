import type { Project } from '../types'
import { assertProject } from '../validate'
import { agency } from './agency'
import { asistente } from './asistente'
import { charlador } from './charlador'
import { escaner } from './escaner'

/** Proyectos del portfolio, en el orden en que aparecen. Se validan al importarse: un dato roto falla en los tests y en arranque, nunca a medias. */
export const PROJECTS: Project[] = [escaner, asistente, charlador, agency].map(assertProject)
